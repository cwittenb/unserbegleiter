// CA-1 · Cache-Sonde für den Mistral-Weg (scripts/cache-probe.mjs).
// Ohne Netz: fetch ist ersetzt; geprüft werden Aufrufe, Anfrage und Auswertung.
import { describe, it, expect } from "vitest";
import { baueAufrufe, baueKern, werteAufruf, gesamturteil, tabelle, probeModell, probeMitAusweichen, erlaubterDenkaufwand, ZEICHEN_JE_TOKEN } from "../../scripts/cache-probe.mjs";

const antwortJson = (prompt, cached) => new Response(JSON.stringify({
  choices: [{ message: { content: "Ok." }, finish_reason: "stop" }],
  usage: { prompt_tokens: prompt, completion_tokens: 3, ...(cached == null ? {} : { prompt_tokens_details: { cached_tokens: cached } }) },
}), { headers: { "content-type": "application/json" } });

const antwortStrom = (prompt, cached) => {
  const ev = [
    { choices: [{ delta: { content: "Ok" } }] },
    { choices: [{ delta: { content: "." }, finish_reason: "stop" }], usage: { prompt_tokens: prompt, completion_tokens: 2, prompt_tokens_details: { cached_tokens: cached } } },
  ];
  return new Response(ev.map(e => "data: " + JSON.stringify(e) + "\n\n").join("") + "data: [DONE]\n\n", { headers: { "content-type": "text/event-stream" } });
};

describe("CA-1 · Aufrufe und Kern", () => {
  it("vier Aufrufe: kalt, gleich, länger, gestreamt; nur der erste ohne Cache-Erwartung", () => {
    const v = [{ role: "user", content: "x" }];
    const a = baueAufrufe(v);
    expect(a.map(x => x.name)).toEqual(["kalt", "gleich", "länger", "gestreamt"]);
    expect(a.map(x => x.cacheErwartet)).toEqual([false, true, true, true]);
    expect(a[1].messages).toBe(v);
    expect(a[2].messages.length).toBe(3);
    expect(a[3].stream).toBe(true);
  });

  it("der Kern ist der echte Kern der Qualitätszeit (wie prompt-masse)", async () => {
    const { system, kernZeichen } = await baueKern();
    expect(kernZeichen).toBe(system[0].length);
    expect(kernZeichen).toBeGreaterThan(15000);
    expect(system[0]).toMatch(/Qualitätszeit/);
  });
});

describe("CA-1 · Auswertung", () => {
  const kern = Math.round(10000 * ZEICHEN_JE_TOKEN);   // 10 000 Token
  it("Treffer ab 90 % der Eingabe, teilweise darunter, kein Treffer bei 0", () => {
    const auf = { name: "gleich", cacheErwartet: true, stream: false };
    expect(werteAufruf(auf, { in: 500, cacheRead: 9500 }, kern).urteil).toBe("Treffer");
    expect(werteAufruf(auf, { in: 6000, cacheRead: 4000 }, kern).urteil).toBe("teilweise");
    expect(werteAufruf(auf, { in: 10000, cacheRead: 0 }, kern).urteil).toBe("kein Treffer");
    expect(werteAufruf(auf, { in: 10000, cacheRead: null }, kern).urteil).toBe("keine Angabe");
    expect(werteAufruf(auf, { in: 500, cacheRead: 9500 }, kern).eingabe).toBe(10000);
  });

  it("misst an den echten Eingabe-Token, nicht am geschätzten Kern (Lauf 28.12., Mistral Small)", () => {
    const auf = { name: "gleich", cacheErwartet: true, stream: false };
    // 22 354 Zeichen Kern ≈ 9 314 Token geschätzt, Mistral zählt aber nur 5 873 Eingabe-Token.
    const z = werteAufruf(auf, { in: 5873 - 5632, cacheRead: 5632 }, 22354);
    expect(z.eingabe).toBe(5873);
    expect(Math.round(z.anteil * 100)).toBe(96);
    expect(z.urteil).toBe("Treffer");
  });

  it("kalter Aufruf: 0 ist in Ordnung, Treffer heißt nur „schon warm“", () => {
    const auf = { name: "kalt", cacheErwartet: false, stream: false };
    expect(werteAufruf(auf, { in: 10000, cacheRead: 0 }, kern).urteil).toBe("kalt (ok)");
    expect(werteAufruf(auf, { in: 100, cacheRead: 9900 }, kern).urteil).toBe("schon warm");
  });

  it("Gesamturteil: ja, teilweise (nur ohne Strom), nein, unklar", () => {
    const z = (urteil, stream = false, aufruf = "gleich") => ({ aufruf, stream, urteil });
    expect(gesamturteil([z("kalt (ok)", false, "kalt"), z("Treffer"), z("Treffer"), z("Treffer", true)])).toMatch(/^JA/);
    expect(gesamturteil([z("Treffer"), z("Treffer"), z("kein Treffer", true)])).toMatch(/^TEILWEISE/);
    expect(gesamturteil([z("kein Treffer"), z("kein Treffer"), z("kein Treffer", true)])).toMatch(/^NEIN/);
    expect(gesamturteil([z("keine Angabe"), z("Treffer"), z("Treffer", true)])).toMatch(/^UNKLAR/);
  });
});

describe("CA-1 · Sonde gegen ein ersetztes fetch", () => {
  it("schickt prompt_cache_key mit, liest Cache-Token aus Antwort und Strom", async () => {
    const { system, verlauf, kernZeichen } = await baueKern();
    const kernToken = Math.round(kernZeichen / ZEICHEN_JE_TOKEN);
    const bodies = [];
    let n = 0;
    const fetchFn = async (_url, init) => {
      const body = JSON.parse(init.body);
      bodies.push(body);
      n++;
      if (body.stream) return antwortStrom(kernToken + 400, kernToken);
      return antwortJson(kernToken + 300, n === 1 ? 0 : kernToken);
    };
    const r = await probeModell({ provider: "mistral", modell: "zai-glm-5-3", apiKey: "k", system, aufrufe: baueAufrufe(verlauf), kernZeichen, fetchFn });
    expect(bodies).toHaveLength(4);
    expect(new Set(bodies.map(b => b.prompt_cache_key)).size).toBe(1);
    expect(bodies[0].prompt_cache_key).toMatch(/^rz-/);
    expect(bodies[3].stream).toBe(true);
    expect(r.zeilen.map(z => z.urteil)).toEqual(["kalt (ok)", "Treffer", "Treffer", "Treffer"]);
    expect(gesamturteil(r.zeilen)).toMatch(/^JA/);
    expect(tabelle([r], kernZeichen)).toMatch(/mistral:zai-glm-5-3 \| gestreamt/);
  });

  it("schickt reasoning_effort nur mit Denkaufwand und genug Ausgabebudget", async () => {
    const { system, verlauf, kernZeichen } = await baueKern();
    const bodies = [];
    const fetchFn = async (_url, init) => { const body = JSON.parse(init.body); bodies.push(body); return body.stream ? antwortStrom(5000, 4800) : antwortJson(5000, 4800); };
    await probeModell({ provider: "mistral", modell: "zai-glm-5-3", apiKey: "k", system, aufrufe: baueAufrufe(verlauf).slice(0, 1), kernZeichen, denkaufwand: "none", fetchFn });
    await probeModell({ provider: "mistral", modell: "zai-glm-5-3", apiKey: "k", system, aufrufe: baueAufrufe(verlauf).slice(0, 1), kernZeichen, fetchFn });
    expect(bodies[0].reasoning_effort).toBe("none");
    expect(bodies[0].max_tokens).toBe(4000);
    expect("reasoning_effort" in bodies[1]).toBe(false);
  });
});

describe("CA-1 · Ausweichen bei abgelehntem Denkaufwand (Nachlauf 28.12.)", () => {
  it("liest den niedrigsten erlaubten Wert aus der Ablehnung", () => {
    expect(erlaubterDenkaufwand('LLM HTTP 400 — {"message":"reasoning_effort \'none\' is not supported for this model; supported values: [\'low\', \'medium\', \'high\']"}', "none")).toBe("low");
    expect(erlaubterDenkaufwand("reasoning_effort none is not supported for this model, supported values: [<ReasoningEffort.high: 'high'>, <ReasoningEffort.medium: 'medium'>]", "none")).toBe("medium");
    expect(erlaubterDenkaufwand("LLM HTTP 400 — model not found", "none")).toBe(null);
  });
  it("wiederholt die Sonde mit dem erlaubten Wert und vermerkt es", async () => {
    const { system, verlauf, kernZeichen } = await baueKern();
    const efforts = [];
    const fetchFn = async (_url, init) => {
      const body = JSON.parse(init.body);
      efforts.push(body.reasoning_effort);
      if (body.reasoning_effort === "none") return new Response(JSON.stringify({ object: "error", message: "reasoning_effort 'none' is not supported for this model; supported values: ['low', 'medium', 'high', 'max']" }), { status: 400, headers: { "content-type": "application/json" } });
      return body.stream ? antwortStrom(5000, 4800) : antwortJson(5000, 4800);
    };
    const r = await probeMitAusweichen({ provider: "mistral", modell: "zai-glm-5-3", apiKey: "k", system, aufrufe: baueAufrufe(verlauf), kernZeichen, denkaufwand: "none", fetchFn });
    expect(efforts[0]).toBe("none");
    expect(efforts.slice(-4)).toEqual(["low", "low", "low", "low"]);
    expect(r.hinweis).toMatch(/ausgewichen auf low/);
    expect(tabelle([r], kernZeichen)).toMatch(/ausgewichen auf low/);
  });
});
