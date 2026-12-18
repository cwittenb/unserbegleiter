// AR-1 · S0 · Wachstumsregeln als Tests (Gesamtuebersicht §8).
//
// Regel 1 · Kern-Pruefung: Der Kern je Gesprächsart steht in
//   tests/fixtures/golden/prompt-zug-<sprache>.json. Er darf schrumpfen (dann
//   festschreiben). Waechst er, laesst scripts/prompt-masse.js --schreibe das
//   nur mit --kern-pruefung <Sprintprotokoll> zu, und jeder so verbuchte
//   Zuwachs muss auf ein Protokoll mit vollstaendiger Kern-Pruefung zeigen.
// Regel 3 · Budget je Zug: hoechstens KARTEN_JE_ZUG_MAX Karten, zusammen
//   die erste kommt immer, weitere zusammen hoechstens KARTEN_ZEICHEN_MAX
//   Zeichen; die Krise steht allein.
// Regel 6 · Jede Karte hat Herkunft, Ausloeser und ein pruefendes Szenario.

import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  baueZugMasse, liesZugMasse, kernJeArt, fehltInKernPruefung, MUSTERVERLAEUFE,
} from "../../scripts/prompt-masse.js";
import {
  baueSchaerfe, SCHAERFUNGEN, KARTEN_JE_ZUG_MAX, KARTEN_ZEICHEN_MAX, EXKLUSIV,
} from "../../core/policies/waechter.js";
import { KARTEN_NACHWEIS } from "../../core/policies/karten-nachweis.js";
import { POLICY_KATALOG } from "../../core/policies/katalog.js";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

describe("AR-1 · Regel 1 · Prompt je Zug und Kern-Sperrklinke", () => {
  for (const sprache of ["de", "en"]) {
    it(sprache + ": je Zug gemessen wie festgeschrieben (sonst: node scripts/prompt-masse.js --schreibe)", async () => {
      const ist = await baueZugMasse(sprache);
      const fest = liesZugMasse(sprache);
      expect(ist).toEqual(fest.zuege);
      expect(kernJeArt(ist)).toEqual(fest.kern);
    }, 30000);

    it(sprache + ": jeder verbuchte Kern-Zuwachs zeigt auf ein Protokoll mit Kern-Prüfung", () => {
      for (const z of liesZugMasse(sprache).kernZuwachs) {
        const datei = path.resolve(ROOT, z.protokoll);
        expect(existsSync(datei), z.protokoll).toBe(true);
        expect(fehltInKernPruefung(readFileSync(datei, "utf8")), z.protokoll).toEqual([]);
        expect(z.nach).toBeGreaterThan(z.von);
      }
    });
  }

  it("Kern-Prüfung: Überschrift und vier Fragen werden erkannt", () => {
    const voll = "# P\n\n## Kern-Prüfung\n\nGilt es in jedem Zug? ja. Prüffrage: C3. Steht es schon da? nein. Kosten: +120 Zeichen je Zug.";
    expect(fehltInKernPruefung(voll)).toEqual([]);
    expect(fehltInKernPruefung("# P\n\nKosten: viel")).toContain("Überschrift");
    expect(fehltInKernPruefung("## Kern-Prüfung\n\nKosten: +5")).toEqual(["gilt in jedem Zug", "Argument / Prüffrage", "steht es schon da"]);
  });

  it("Musterverläufe decken jede Gesprächsart des Katalogs mit Phasen ab", () => {
    const mitPhasen = Object.entries(POLICY_KATALOG).filter(([, e]) => e.phasen).map(([art]) => art).sort();
    expect(Object.keys(MUSTERVERLAEUFE).sort()).toEqual(mitPhasen);
  });
});

describe("AR-1 · Regel 3 · Budget je Zug", () => {
  it("Grenzen sind die vereinbarten (drei Karten, 1 500 Zeichen, Krise exklusiv)", () => {
    expect(KARTEN_JE_ZUG_MAX).toBe(3);
    expect(KARTEN_ZEICHEN_MAX).toBe(1500);
    expect(EXKLUSIV).toEqual(["krise"]);
  });

  it("ohne kartenJeZug bleibt es bei einer Karte (Verhalten vor AR-1)", () => {
    // Echte Fabriken mit erfundenem Korpus: beide Karten treffen.
    const s = baueSchaerfe({ schaerfungen: ["anteile", "entwicklung"] }, () => ({
      waechter: {
        anteile: { signal: /x/, text: "ANTEILE" },
        entwicklung: { signal: /x/, text: "ENTWICKLUNG" },
      },
    }));
    expect(s([{ role: "user", content: "x" }])).toBe("ANTEILE");
  });

  it("mit kartenJeZug 3: erste Karte immer, weitere im Budget, Rangfolge = Katalog", () => {
    const k = () => ({
      waechter: {
        anteile: { signal: /x/, text: "A".repeat(2800) },
        entwicklung: { signal: /x/, text: "E".repeat(1400) },
        skepsis: { signal: /x/, text: "S".repeat(200) },
      },
    });
    const s = baueSchaerfe({ schaerfungen: ["anteile", "entwicklung", "skepsis"], kartenJeZug: 3 }, k);
    // erste (2 800) kommt immer; weitere: 1 400 ≤ 1 500, dazu 200 wäre 1 600 → skepsis fällt weg
    expect(s([{ role: "user", content: "x" }])).toBe("A".repeat(2800) + "\n\n" + "E".repeat(1400));
    const zwei = baueSchaerfe({ schaerfungen: ["anteile", "skepsis", "entwicklung"], kartenJeZug: 2 }, k);
    // höchstens zwei Karten
    expect(zwei([{ role: "user", content: "x" }])).toBe("A".repeat(2800) + "\n\n" + "S".repeat(200));
  });

  it("die Krise steht allein, wenn sie als erste trifft", () => {
    const k = () => ({
      waechter: {
        krise: { signal: /x/, text: "KRISE" },
        anteile: { signal: /x/, text: "ANTEILE" },
      },
    });
    const s = baueSchaerfe({ schaerfungen: ["krise", "anteile"], kartenJeZug: 3 }, k);
    expect(s([{ role: "user", content: "x" }])).toMatch(/^KRISE/);
    expect(s([{ role: "user", content: "x" }])).not.toMatch(/ANTEILE/);
  });

  it("keine Gesprächsart überschreitet das Limit", () => {
    for (const e of Object.values(POLICY_KATALOG)) expect(e.kartenJeZug || 1).toBeLessThanOrEqual(KARTEN_JE_ZUG_MAX);
  });

});

describe("AR-1 · Regel 6 · Nachweis je Karte", () => {
  const ids = new Set(SZENARIEN.map(s => s.id));

  it("jede Schärfung hat Herkunft, Auslöser und mindestens ein existierendes Szenario", () => {
    for (const name of Object.keys(SCHAERFUNGEN)) {
      const n = KARTEN_NACHWEIS[name];
      expect(n, name).toBeTruthy();
      expect(n.herkunft, name).toMatch(/\S/);
      expect(n.ausloeser, name).toMatch(/\S/);
      expect(n.szenarien.length, name).toBeGreaterThan(0);
      for (const id of n.szenarien) expect(ids.has(id), name + " → " + id).toBe(true);
    }
  });

  it("kein Nachweis ohne Karte (verwaiste Einträge fallen auf)", () => {
    for (const name of Object.keys(KARTEN_NACHWEIS)) expect(SCHAERFUNGEN[name], name).toBeTruthy();
  });
});
