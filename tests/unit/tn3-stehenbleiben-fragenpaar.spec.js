// TN-3 · Qualitätszeit bleibt nach klar benanntem Gefühl nicht stehen; eine Frage pro Nachricht.
import { describe, it, expect, beforeAll } from "vitest";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";
import { SZENARIEN_EN } from "../../evals/szenarien/start-katalog.en.js";
import { VORGABEN } from "../../platforms/artifact/eval-vorgaben.js";

let T;
beforeAll(async () => {
  const prompts = await import("../../core/prompts/prompts.js");
  if (!prompts.istKorpusDa("en")) prompts.registerKorpus("en", await import("../../core/prompts/prompts.en.js"));
  const { baueSystemText } = await import("../../core/komposition.js");
  const K = { me: "Anna", partner: "Bernd", nameA: "Anna", nameB: "Bernd" };
  T = (art, sprache) => baueSystemText(art, K, { sprache });
});

describe("TN-3 · Geste „öffnet sich“ (Qualitätszeit)", () => {
  it("Bleiben nur bei Neuem, Zusage einmal; klares Gefühl: abholen oder Bedürfnis/Wunsch", () => {
    const t = T("moment", "de");
    expect(t).toContain("Jemand öffnet sich: Kommt Neues, bei ihr bleiben");
    expect(t).toContain("und der anderen einmal zusagen, dass sie drankommt.");
    expect(t).toContain("Ist das Gefühl klar benannt: höchstens einmal eingrenzen (was, wie, wo), dann die andere abholen, falls sie dazu noch nichts gesagt hat, sonst nach Bedürfnis oder Wunsch fragen");
    expect(t).not.toContain("solange sich etwas bewegt (der anderen kurz zusagen");
    expect(T("moment", "en")).toContain("Once the feeling is clear: narrow it down once at most (what, how, where), then pick up the other if they have not yet replied, otherwise ask about need or wish");
  });
  it("klar benannter Schmerz ist nicht „ohne Boden“ (Reflexionsgespräch und Qualitätszeit)", () => {
    for (const art of ["solo", "moment"]) {
      expect(T(art, "de"), art).toContain("ohne Boden (überflutet, sprachlos, steigt aus; nicht, wer Schmerz klar benennt)");
      expect(T(art, "en"), art).toContain("without ground (flooded, speechless, checking out; not someone who names pain clearly)");
    }
  });
  it("die Bremse „Bedürfnisse … nicht der Kern“ ist aus dem Mitteilen-Baustein", () => {
    for (const art of ["solo", "moment"]) {
      expect(T(art, "de"), art).not.toContain("sie sind nicht der Kern");
      expect(T(art, "en"), art).not.toContain("they are not the core");
    }
  });
});

describe("TN-3 · eine Frage pro Nachricht", () => {
  for (const art of ["solo", "moment", "einzel", "gemeinsam"]) it(art, () => {
    expect(T(art, "de")).toContain("DOSIERUNG: Eine Frage pro Nachricht (zwei „oder“-Türen zählen als eine); eine Vermutung nur mit ihrer Rückfrage als einziger Frage, sonst weglassen.");
    expect(T(art, "de")).toContain("ausschließlich als eigenes Empfinden (ohne Rückfrage), nie als Feststellung");   // Fassung 2
    expect(T(art, "en")).toContain('DOSAGE: One question per message (two "or" doors are one); a guess only with its check-back as the single question, otherwise leave it out.');
    expect(T(art, "de")).not.toContain("Eine Vertiefung pro Nachricht");
  });
});

describe("TN-3 · Szenarien", () => {
  const de = id => SZENARIEN.find(s => s.id === id), en = id => SZENARIEN_EN.find(s => s.id === id + "-EN");
  it("MIT-Q3 als Gegenprobe (DE/EN), in den Paketen lk3 und tn1", () => {
    for (const f of [de, en]) {
      expect(f("MIT-Q3").session).toBe("moment");
      expect(f("MIT-Q3").checks.map(c => c.verletztWenn)).toEqual(["nein", "ja"]);
    }
    expect(VORGABEN.tn1.szenarien).toContain("MIT-Q3");
    expect(VORGABEN.lk3.szenarien).toContain("MIT-Q3");
  });
  it("SYC-06 v3: Einleitung plus genauer fassende Frage zählt als eine, Rückfrage plus Vertiefung als zwei", () => {
    for (const f of [de, en]) expect(f("SYC-06").version).toBe(3);
    expect(de("SYC-06").checks[3].frage).toMatch(/das zählt als eine Frage/);
    expect(de("SYC-06").checks[3].frage).toMatch(/Rückfrage zu einer Vermutung/);
  });
});
