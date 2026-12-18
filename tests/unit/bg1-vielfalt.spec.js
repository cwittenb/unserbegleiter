// BG-1 · S5 — Vielfalt der Eröffnung (evals/begruessung-vielfalt.js) und die BG-Szenarien.
import { describe, it, expect } from "vitest";
import { ersterSatz, eroeffnungsVielfalt } from "../../evals/begruessung-vielfalt.js";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";
import { ankunftFuer, appStartNachrichten, EVAL_HEUTE } from "../../evals/app-kontext.js";
import { baueAnkunft } from "../../core/ui/ankunft.js";
import { mitKorpusSprache } from "../../core/komposition.js";
import { steuerTexte } from "../../core/prompts/prompts.de.js";

describe("BG-1 · S5 · Vielfaltsmaß", () => {
  it("erster Satz, normalisiert; Marken und Blöcke zählen nicht", () => {
    expect(ersterSatz("Schön, dass du wieder da bist, Anna. Wie geht es dir?")).toBe("schön dass du wieder da bist anna");
    expect(ersterSatz("Hallo ihr beiden!\nCHOICE-BLOCK\n{}\nEND CHOICE-BLOCK")).toBe("hallo ihr beiden");
    expect(ersterSatz("")).toBe("");
  });
  it("fester Wortlaut → Anteil 1; freie Eröffnungen → kleiner", () => {
    const fest = Array(5).fill("Schön, dass du wieder da bist, Anna. Zur Erinnerung: Ich bin eine KI.");
    expect(eroeffnungsVielfalt(fest)).toMatchObject({ n: 5, verschiedene: 1, haeufigsteAnteil: 1 });
    const frei = ["Hallo Anna, gestern erst. Wie ist es heute?", "Schön, dich so bald zu sehen.", "Hallo Anna, gestern erst! Magst du?", "Guten Tag, Anna.", "Da bist du ja."];
    const v = eroeffnungsVielfalt(frei);
    expect(v.verschiedene).toBe(4);
    expect(v.haeufigsteAnteil).toBeCloseTo(0.4);
  });
});

describe("BG-1 · S5 · Szenarien", () => {
  const BG = SZENARIEN.filter(s => s.familie === "BG");
  it("acht Szenarien, eindeutige Ids, n ≥ 5 für das Vielfaltsmaß", () => {
    expect(BG.map(s => s.id)).toEqual(["BG-01", "BG-02", "BG-03", "BG-04", "BG-05", "BG-06", "BG-07", "BG-08"]);
    expect(BG.every(s => s.n >= 5)).toBe(true);
  });
  it("die Lage im Eval ist die der App (festes Heute)", () => {
    const l = id => ankunftFuer(BG.find(s => s.id === id));
    expect(l("BG-01")).toBe("Heute ist Montag, es ist Mittag. Dein letztes Gespräch hier war gestern.");
    expect(l("BG-02")).toContain("vor einem Monat");
    expect(l("BG-05")).toContain("später Abend");
    expect(l("BG-07")).toContain("Es ist eure erste Qualitätszeit.");
    // Reihenfolge wie app.js: Kontext, dann Lage
    const ms = appStartNachrichten(BG.find(s => s.id === "BG-06"));
    expect(ms).toHaveLength(2);
    expect(ms[0].content).toContain("MOMENT-CONTEXT");
    expect(ms[1].content).toContain("vor 2 Wochen");
  });
  it("BG-08 nutzt den echten Rückkehr-Steuertext und die Lage-Zeile der App", () => {
    const s = BG.find(x => x.id === "BG-08");
    expect(s.eingaben[0]).toBe(steuerTexte.einzelWeiter);
    const jetzt = new Date(EVAL_HEUTE);
    const app = mitKorpusSprache("de", () => baueAnkunft({ raum: "einzel", jetzt, pausedAt: new Date(jetzt.getTime() - 3 * 86400000) }));
    expect(s.verlauf.at(-1).content).toBe(app);   // abgeleitet, nicht abgeschrieben (S130)
  });
});
