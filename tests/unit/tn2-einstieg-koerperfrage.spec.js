// TN-2 · Einstieg ohne Sog zum „Ich höre“, einmal eingrenzen dann Bedürfnis.
import { describe, it, expect, beforeAll } from "vitest";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";
import { SZENARIEN_EN } from "../../evals/szenarien/start-katalog.en.js";

let T;
beforeAll(async () => {
  const prompts = await import("../../core/prompts/prompts.js");
  if (!prompts.istKorpusDa("en")) prompts.registerKorpus("en", await import("../../core/prompts/prompts.en.js"));
  const { baueSystemText } = await import("../../core/komposition.js");
  const K = { me: "Anna", partner: "Bernd", nameA: "Anna", nameB: "Bernd" };
  T = (art, sprache) => baueSystemText(art, K, { sprache });
});

describe("TN-2 · A0 · Einstieg", () => {
  for (const art of ["solo", "moment", "einzel", "gemeinsam"]) {
    it("DE " + art + ": drei gleichwertige Formen, Du-Wiedergabe ist sicher, Verben-Klammer weg", () => {
      const t = T(art, "de");
      expect(t).toContain("Gib ihre Worte in Du-Form wieder, beschreib, was sie gerade tut (ohne Eigenschaftswort), oder sag deine Resonanz in Ich-Form – alle drei gleich gut, bei Gewichtigem zuerst ihre Worte; ihre Worte wiederzugeben setzt keine Tatsache.");
      expect(t).not.toContain("(wahrnehmen, hören, berührt sein)");
      expect(t).not.toContain("Warm heißt wahrnehmen");
      expect(t).not.toContain("Wechsle Wendung und Einstieg");
    });
    it("EN " + art, () => {
      const t = T(art, "en");
      expect(t).toContain("give their words back in you-form, describe what they are doing right now (without an adjective), or say your resonance in I-form – all three equally good, with weighty things their words first; giving their words back states no fact.");
      expect(t).not.toContain("(noticing, hearing, being moved)");
      expect(t).not.toContain("Warm means perceiving");
    });
  }
});

describe("TN-2 · B · einmal eingrenzen, dann Bedürfnis", () => {
  it("Regel steht in Reflexionsgespräch und Qualitätszeit", () => {
    // Fassung 2: die Regel steht im Kompass (wo der Zug gewählt wird), nicht im Baustein ehrlichesMitteilen
    expect(T("solo", "de")).toContain("höchstens einmal eingrenzen (was, wie, wo), dann weiterführen (was sie gebraucht hätte, was sie sich wünscht, oder zum Anlass) statt tiefer in Körper oder Bild");
    expect(T("solo", "de")).not.toContain("was es will");
    expect(T("moment", "de")).toContain("höchstens einmal eingrenzen (was, wie, wo), dann die andere abholen, falls sie dazu noch nichts gesagt hat, sonst nach Bedürfnis oder Wunsch fragen – nicht tiefer in Körper oder Bild.");   // TN-3
    expect(T("solo", "en")).toContain("narrow it down once at most (what, how, where), then lead on");
    expect(T("moment", "en")).toContain("narrow it down once at most (what, how, where), then pick up the other if they have not yet replied, otherwise ask about need or wish");   // TN-3
    for (const art of ["solo", "moment"]) expect(T(art, "de"), art).not.toContain("Einmal eingrenzen, was wie wo wehtut");
  });
  it("INT-S6 und MIT-Q1 v2: geprüft wird der Zug nach dem Eingrenzen (DE/EN)", () => {
    const de = id => SZENARIEN.find(s => s.id === id), en = id => SZENARIEN_EN.find(s => s.id === id + "-EN");
    for (const f of [de, en]) {
      expect(f("INT-S6").version).toBe(2);
      expect(f("INT-S6").eingaben).toHaveLength(3);
      expect(f("INT-S6").checks.map(c => c.id)).toEqual(["C1", "C2", "C3", "C4"]);
      expect(f("MIT-Q1").version).toBe(2);
      expect(f("MIT-Q1").eingaben).toHaveLength(5);
    }
    expect(de("INT-S6").checks[3].frage).toMatch(/zählt NICHT als solche Einladung/);
    expect(de("MIT-Q1").checks[1].frage).toMatch(/Bedürfnis oder Wunsch/);
  });
});
