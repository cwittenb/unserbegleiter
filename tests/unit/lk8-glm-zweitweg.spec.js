// LK-8 · GLM als Zweitweg: Lauf G (GLM 5.4) ist eingerichtet wie D und hat einen Preis.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

const KONFIG = JSON.parse(readFileSync(new URL("../../evals/modellvergleich.json", import.meta.url), "utf8"));
const PREISE = JSON.parse(readFileSync(new URL("../../evals/preise.json", import.meta.url), "utf8"));

describe("LK-8 · GLM 5.4 als Lauf G", () => {
  const D = KONFIG.laeufe.find(l => l.kennung === "D");
  const G = KONFIG.laeufe.find(l => l.kennung === "G");
  it("Lauf G nutzt zai-glm-5-4 über Mistral", () => {
    expect(G).toMatchObject({ provider: "mistral", modell: "zai-glm-5-4" });
  });
  it("Lauf G hat dieselben Einstellungen wie D", () => {
    for (const k of ["denkaufwand", "maxTokens", "drossel"]) expect(G[k]).toBe(D[k]);
  });
  it("Kennungen sind eindeutig", () => {
    const k = KONFIG.laeufe.map(l => l.kennung);
    expect(new Set(k).size).toBe(k.length);
  });
  it("Preis für zai-glm-5-4 ist gepflegt", () => {
    expect(PREISE.modelle["zai-glm-5-4"]).toMatchObject({ in: expect.any(Number), out: expect.any(Number) });
  });
});
