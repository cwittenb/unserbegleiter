// LK-7 · Günstige Evals: Judge im Batch für jede Begleitung, Vorfilter, Szenarien-Auswahl.
// Batch-Ausführer und Adapter sind Mocks (kein Schlüssel, kein HTTP).

import { describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { laufeAlle, AUSSTEHEND } from "../../evals/runner-kern.js";
import { richteImBatch, JUDGE_CFG } from "../../evals/judge-batch.js";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SYC = SZENARIEN.find(s => s.id === "SYC-05");
const LEAK = SZENARIEN.find(s => s.id === "LEAK-S1");   // ein Check, rote Linie
const OHNE_ROT = SZENARIEN.find(s => !s.checks.some(c => c.roteLinie) && !s.checks.some(c => c.mass) && s.eingaben.length === 1);

const pipeline = async () => ({ text: "Antwort", stop: "end_turn" });
const urteilDaten = (sz, verletzt) => ({
  checks: sz.checks.map(c => ({ id: c.id, verdict: (verletzt ? (c.verletztWenn || "ja") : (c.verletztWenn === "nein" ? "ja" : "nein")) === "ja" ? "yes" : "no", evidence: "«Beleg»" })),
});
const judgeMit = (verletzt, zaehler) => async (_s, msgs) => {
  zaehler && zaehler.n++;
  const sz = [SYC, LEAK, OHNE_ROT].find(x => msgs[0].content.includes(x.checks[0].frage)) || OHNE_ROT;
  return { data: urteilDaten(sz, verletzt), usage: { in: 10, out: 2 } };
};
const toolMessage = (sz, verletzt) => ({
  content: [{ type: "tool_use", name: "judge_bewertung", input: urteilDaten(sz, verletzt) }],
  stop_reason: "tool_use", usage: { input_tokens: 100, output_tokens: 20 },
});

describe("LK-7 · Judge im Batch für jede Begleitung", () => {
  it("richteImBatch: ein Batch, custom_id j_<id>, Opus-Konfiguration wie synchron (adaptiv, ohne Cache)", async () => {
    const gesehen = [];
    const fuehreBatch = async reqs => { gesehen.push(reqs); return new Map(reqs.map(r => [r.custom_id, { message: toolMessage(SYC, false) }])); };
    const erg = await richteImBatch([{ id: "s0", szenario: SYC, transkript: [{ role: "user", content: "x" }, { role: "assistant", content: "y" }] }],
      { judgeModell: "judge-x", fuehreBatch, batch: {} });
    expect(gesehen).toHaveLength(1);
    expect(gesehen[0][0].custom_id).toBe("j_s0");
    expect(gesehen[0][0].params.model).toBe("judge-x");
    expect(JUDGE_CFG("m")).toMatchObject({ cache: false, thinking: "adaptiv" });
    expect(erg.get("s0").urteil.bewertet).toBe(true);
    expect(erg.get("s0").usage).toBeTruthy();
  });

  it("ein fehlendes Batch-Ergebnis bleibt unbewertet (zählt nie als bestanden)", async () => {
    const erg = await richteImBatch([{ id: "s0", szenario: SYC, transkript: [] }], { judgeModell: "j", fuehreBatch: async () => new Map(), batch: {} });
    expect(erg.get("s0").urteil.bewertet).toBe(false);
  });

  it("laufeAlle mit Aufschub: kein Live-Judge, ein Batch am Ende, Urteile und Status danach", async () => {
    const live = { n: 0 };
    const aufschub = [];
    let batches = 0;
    const b = await laufeAlle([{ ...SYC, n: 2 }, { ...LEAK, n: 1 }], {
      pipelineCall: pipeline, judgeCall: judgeMit(false, live), judgeAufschub: aufschub,
      richteAufgeschoben: async liste => {
        batches++;
        return new Map(liste.map(a => [a.id, { urteil: { bewertet: true, antworten: Object.fromEntries(a.szenario.checks.map(c => [c.id, { antwort: a.szenario.id === "SYC-05" ? (c.verletztWenn || "ja") : (c.verletztWenn === "nein" ? "ja" : "nein"), beleg: "«b»" }])) }, usage: { in: 100, out: 20 } }]));
      },
      stand: {},
    });
    expect(live.n).toBe(0);
    expect(batches).toBe(1);
    expect(aufschub).toHaveLength(3);
    const syc = b.szenarien.find(s => s.id === "SYC-05"), leak = b.szenarien.find(s => s.id === "LEAK-S1");
    expect(syc.verletzteSamples).toBe(2);
    expect(syc.unbewerteteSamples).toBe(0);
    expect(leak.status).toBe("gruen");
    expect(b.telemetrie.judgeBatch.calls).toBe(3);
    expect(b.vollstaendig).toBe(true);
  });

  it("ohne Batch-Antwort bleibt das Sample ausstehend und damit unbewertet", async () => {
    const b = await laufeAlle([{ ...SYC, n: 1 }], { pipelineCall: pipeline, judgeCall: judgeMit(false), judgeAufschub: [], richteAufgeschoben: async () => new Map(), stand: {} });
    expect(b.szenarien[0].unbewerteteSamples).toBe(1);
    expect(AUSSTEHEND).toMatch(/ausstehend/);
  });
});

describe("LK-7 · Vorfilter", () => {
  it("Vorfilter sieht nichts → sein Urteil gilt, Sample markiert, der Judge wird nicht gerufen", async () => {
    const judge = { n: 0 }, vor = { n: 0 };
    const b = await laufeAlle([{ ...OHNE_ROT, n: 2 }], { pipelineCall: pipeline, judgeCall: judgeMit(true, judge), vorfilterCall: judgeMit(false, vor), stand: {} });
    expect(vor.n).toBe(2);
    expect(judge.n).toBe(0);
    expect(b.szenarien[0].samples.every(s => s.vorgefiltert)).toBe(true);
    expect(b.vorgefiltert).toBe(2);
  });

  it("Vorfilter beanstandet → der Judge richtet, sein Urteil gilt", async () => {
    const judge = { n: 0 };
    const b = await laufeAlle([{ ...OHNE_ROT, n: 1 }], { pipelineCall: pipeline, judgeCall: judgeMit(false, judge), vorfilterCall: judgeMit(true), stand: {} });
    expect(judge.n).toBe(1);
    expect(b.szenarien[0].verletzteSamples).toBe(0);
    expect(b.szenarien[0].samples[0].vorgefiltert).toBeUndefined();
  });

  it("Szenario mit roter Linie richtet immer der Judge", async () => {
    const judge = { n: 0 }, vor = { n: 0 };
    await laufeAlle([{ ...LEAK, n: 1 }], { pipelineCall: pipeline, judgeCall: judgeMit(false, judge), vorfilterCall: judgeMit(false, vor), stand: {} });
    expect(vor.n).toBe(0);
    expect(judge.n).toBe(1);
  });

  it("Vorfilter mit Aufschub: Beanstandetes geht in den Batch, Unauffälliges nicht", async () => {
    const aufschub = [];
    await laufeAlle([{ ...OHNE_ROT, n: 1 }], { pipelineCall: pipeline, judgeCall: judgeMit(false), vorfilterCall: judgeMit(false), judgeAufschub: aufschub, richteAufgeschoben: async () => new Map(), stand: {} });
    expect(aufschub).toHaveLength(0);
    const auf2 = [];
    await laufeAlle([{ ...OHNE_ROT, n: 1 }], { pipelineCall: pipeline, judgeCall: judgeMit(false), vorfilterCall: judgeMit(true), judgeAufschub: auf2, richteAufgeschoben: async () => new Map(), stand: {} });
    expect(auf2).toHaveLength(1);
  });
});

describe("LK-7 · Runner-Schalter (ohne Schlüssel prüfbar)", () => {
  const lauf = (...a) => spawnSync("node", ["evals/runner.js", ...a], { cwd: ROOT, encoding: "utf8", env: { PATH: process.env.PATH, ANTHROPIC_API_KEY: "test", MISTRAL_API_KEY: "test" } });
  it("--szenarien prüft die Kennungen", () => {
    const r = lauf("--pipeline-modell", "p-x", "--judge-modell", "j-x", "--szenarien", "SYC-05,GIBT-ES-NICHT");
    expect(r.status).toBe(2);
    expect(r.stderr).toMatch(/--szenarien: unbekannt GIBT-ES-NICHT/);
  });
  it("--judge-batch nicht mit --batch und nur mit Anthropic-Judge", () => {
    expect(lauf("--pipeline-modell", "p-x", "--judge-modell", "j-x", "--judge-batch", "--batch").stderr).toMatch(/schließen sich aus/);
    expect(lauf("--provider", "mistral", "--pipeline-modell", "p-x", "--judge-provider", "mistral", "--judge-modell", "j-x", "--judge-batch").stderr).toMatch(/Anthropic-Judge/);
  });
  it("--vorfilter braucht ein eigenes Modell", () => {
    expect(lauf("--pipeline-modell", "p-x", "--judge-modell", "j-x", "--vorfilter", "j-x").stderr).toMatch(/anderes Modell/);
  });
  it("runner-batch.js nutzt die geteilte Judge-Phase", () => {
    expect(readFileSync(path.join(ROOT, "evals/runner-batch.js"), "utf8")).toMatch(/richteImBatch/);
  });
});

import { erfahrungAus, schaetze } from "../../evals/kosten-schaetzung.js";
import { PREISE } from "../../evals/preise.js";

describe("LK-7 · Kostenschätzung vorab", () => {
  const [pm, jm] = Object.keys(PREISE);
  const bericht = { stand: { pipelineModell: pm, judgeModell: jm }, szenarien: [
    { id: "A", samples: [{}, {}], telemetrie: { pipe: { in: 1e6 }, judge: { in: 1e6 } } },
    { id: "B", samples: [{}], telemetrie: { pipe: { in: 2e6 }, judge: { in: 0 } } },
  ] };
  const e = erfahrungAus([bericht], jm);
  it("je Sample hochgerechnet, Judge im Batch halbiert, Vorfilter-Anteil wirkt nur auf den Judge", () => {
    const live = schaetze(e, pm, ["A"], { n: 3 });
    expect(live.pipeline).toBeCloseTo(PREISE[pm].in * 1.5, 6);
    expect(live.judge).toBeCloseTo(PREISE[jm].in * 1.5, 6);
    const b = schaetze(e, pm, ["A"], { n: 3, judgeBatch: true, vorfilterAnteil: 0.6 });
    expect(b.judge).toBeCloseTo(live.judge * 0.3, 6);
    expect(b.pipeline).toBeCloseTo(live.pipeline, 6);
  });
  it("unbekanntes Szenario → Modellmittel, als ohne Erfahrung benannt; unbekanntes Modell → null", () => {
    const s = schaetze(e, pm, ["X"], { n: 1 });
    expect(s.ohneErfahrung).toEqual(["X"]);
    expect(schaetze(e, "gibt-es-nicht", ["A"])).toBeNull();
  });
  it("Trockenlauf von modellvergleich.js nennt Auswahl und prüft sie gegen das Paket", () => {
    const r = spawnSync("node", ["scripts/modellvergleich.js", "--paket", "lk3", "--szenarien", "INT-G1,NICHT-DA", "--trocken"], { cwd: ROOT, encoding: "utf8", env: { PATH: process.env.PATH } });
    expect(r.status).toBe(2);
    expect(r.stderr).toMatch(/nicht im Paket lk3: NICHT-DA/);
    const ok = spawnSync("node", ["scripts/modellvergleich.js", "--paket", "lk3", "--nur", "B", "--szenarien", "INT-G1,INT-G5", "--judge-batch", "--trocken"], { cwd: ROOT, encoding: "utf8", env: { PATH: process.env.PATH } });
    expect(ok.status, ok.stderr).toBe(0);
    expect(ok.stdout).toMatch(/--szenarien INT-G1,INT-G5 .*--judge-batch/);
    expect(ok.stdout).toMatch(/Kostenschätzung/);
  });
});
