// TP-1 · Schritt 3 · Rauchtest-Skript ohne Netz. Der gefaelschte fetch spielt
// die Antworten des Workers; dazu ein Lauf gegen den echten Worker (Miniflare)
// in tests/worker/tp1-rauchtest-worker.spec.js.

import { describe, it, expect } from "vitest";
import { fuehreRauchtest, formatiere, leseArgumente } from "../../scripts/rauchtest-betrieb.mjs";

const TOKEN = "geheim-tp1-token";
const BB_GUT = {
  kern: { version: "1.0.0-s0", hash: "abc123" },
  llm: { provider: "anthropic", modell: "m", schluesselGesetzt: true, denkmodus: "aus", vollstaendig: true },
  mail: { hostGesetzt: true, absenderGesetzt: true, anmeldungGesetzt: true, heloGesetzt: true, adressSchluesselGesetzt: true, adressPflicht: true },
  speicher: { kvGebunden: true },
};

function falscherWorker({ health = { kv: true }, bb = BB_GUT, bbStatus = 200, mailtest = { ok: true, weg: "smtp", gesendet: false } } = {}) {
  const aufrufe = [];
  const f = async (url, init = {}) => {
    aufrufe.push({ url, init });
    const pfad = new URL(url).pathname;
    const antwort = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    if (pfad === "/api/health") return antwort(health);
    if (init.headers["x-admin-token"] !== TOKEN) return antwort({ error: "x" }, 401);
    if (pfad === "/api/betriebsbild") return antwort(bb, bbStatus);
    if (pfad === "/api/mailtest") return antwort(mailtest);
    return antwort({}, 404);
  };
  f.aufrufe = aufrufe;
  return f;
}
const lauf = (opts = {}, worker = falscherWorker()) =>
  fuehreRauchtest({ basis: "https://instanz.test/", token: TOKEN, an: "du@example.test", fetch: worker, ...opts });
const rote = erg => erg.pruefungen.filter(p => !p.ok).map(p => p.name + ": " + p.grund);

describe("TP-1 · Rauchtest-Skript", () => {
  it("vollstaendige Instanz: alles gruen, ohne --senden wird senden:false geschickt", async () => {
    const w = falscherWorker();
    const erg = await lauf({}, w);
    expect(rote(erg)).toEqual([]);
    expect(erg.ok).toBe(true);
    const mt = w.aufrufe.find(a => a.url.endsWith("/api/mailtest"));
    expect(JSON.parse(mt.init.body)).toEqual({ to: "du@example.test", senden: false });
    expect(w.aufrufe.map(a => a.url)).toEqual([
      "https://instanz.test/api/health", "https://instanz.test/api/betriebsbild", "https://instanz.test/api/mailtest",
    ]);
  });

  it("nur Lese-Aufrufe plus Mailtest: kein Paar, kein Schreiben", async () => {
    const w = falscherWorker();
    await lauf({}, w);
    for (const a of w.aufrufe) expect(a.url).not.toMatch(/\/api\/(paar|relink|resend|broadcast|bstate|pstate)/);
  });

  it("--senden schickt senden:true", async () => {
    const w = falscherWorker({ mailtest: { ok: true, weg: "smtp", gesendet: true } });
    const erg = await lauf({ senden: true }, w);
    const mt = w.aufrufe.find(a => a.url.endsWith("/api/mailtest"));
    expect(JSON.parse(mt.init.body).senden).toBe(true);
    expect(erg.pruefungen.find(p => p.name.startsWith("Versandweg")).name).toContain("echte Testmail");
  });

  it.each([
    ["fehlender LLM-Schluessel", { bb: { ...BB_GUT, llm: { ...BB_GUT.llm, schluesselGesetzt: false, vollstaendig: false } } }, "Begleitung (LLM)"],
    ["fehlender EMAIL_KEY", { bb: { ...BB_GUT, mail: { ...BB_GUT.mail, adressSchluesselGesetzt: false } } }, "Mail-Konfiguration: fehlt: EMAIL_KEY"],
    ["abgeschaltete Adresspflicht", { bb: { ...BB_GUT, mail: { ...BB_GUT.mail, adressPflicht: false } } }, "Adresspflicht"],
    ["KV nicht gebunden", { health: { kv: false } }, "Speicher (KV)"],
    ["gescheiterter Mailtest", { mailtest: { ok: false, weg: "smtp", stufe: "AUTH", meldung: "535" } }, "Stufe AUTH: 535"],
  ])("%s: rot mit Grund", async (_, worker, erwartet) => {
    const erg = await lauf({}, falscherWorker(worker));
    expect(erg.ok).toBe(false);
    expect(rote(erg).join("\n")).toContain(erwartet);
  });

  it("falsches Token: rot, und danach keine weiteren Abfragen", async () => {
    const w = falscherWorker();
    const erg = await lauf({ token: "falsch" }, w);
    expect(rote(erg)).toEqual(["Admin-Token: Admin-Token fehlt oder ist falsch"]);
    expect(w.aufrufe.some(a => a.url.endsWith("/api/mailtest"))).toBe(false);
  });

  it("ohne Token oder Basis: rot, kein Aufruf", async () => {
    const w = falscherWorker();
    expect((await lauf({ token: "" }, w)).ok).toBe(false);
    expect((await lauf({ basis: "" }, w)).ok).toBe(false);
    expect(w.aufrufe).toEqual([]);
  });

  it("Netz weg: rot mit Grund statt Absturz", async () => {
    const erg = await lauf({}, async () => { throw new Error("ENOTFOUND"); });
    expect(rote(erg)).toEqual(["Erreichbar: Verbindung fehlgeschlagen: ENOTFOUND"]);
  });

  it("das Token steht in keiner Ausgabe", async () => {
    for (const w of [falscherWorker(), falscherWorker({ mailtest: { ok: false, stufe: "AUTH", meldung: "x" } })]) {
      const erg = await lauf({}, w);
      expect(JSON.stringify(erg)).not.toContain(TOKEN);
      expect(formatiere(erg, "https://instanz.test")).not.toContain(TOKEN);
    }
  });

  it("Token als Argument wird erkannt (die CLI verweigert es dann)", () => {
    expect(leseArgumente(["--basis", "x", "--token", "t"]).tokenAlsArgument).toBe(true);
    expect(leseArgumente(["--basis", "x", "--an", "a@b", "--senden"])).toEqual({ basis: "x", an: "a@b", senden: true });
  });
});
