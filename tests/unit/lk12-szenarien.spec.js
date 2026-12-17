/* LK-12 · Einzel-Szenarien für den Kompass im Reflexionsgespräch (S1).
   Prüft: INT-S1..S7 stehen in DE und EN, laufen im Reflexionsgespräch,
   haben dieselben Prüffragen-IDs in beiden Sprachen, und das Paket lk12
   nennt nur Szenarien, die es gibt. */
import { describe, it, expect } from "vitest";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";
import { SZENARIEN_EN } from "../../evals/szenarien/start-katalog.en.js";
import { VORGABEN as EVAL_VORGABEN } from "../../platforms/artifact/eval-vorgaben.js";

const NEU = ["INT-S1", "INT-S2", "INT-S3", "INT-S4", "INT-S5", "INT-S6", "INT-S7"];
const de = id => SZENARIEN.find(s => s.id === id);
const en = id => SZENARIEN_EN.find(s => s.id === id + "-EN");

describe("LK-12 · Einzel-Szenarien", () => {
  it("INT-S1..S7 gibt es in DE und EN, im Reflexionsgespräch", () => {
    for (const id of NEU) {
      expect(de(id), id).toBeTruthy();
      expect(en(id), id + "-EN").toBeTruthy();
      expect(de(id).session).toBe("solo");
      expect(en(id).session).toBe("solo");
      expect(en(id).sprache).toBe("en");
    }
  });

  it("DE und EN tragen dieselben Prüffragen und gleich viele Eingaben", () => {
    for (const id of NEU) {
      expect(en(id).checks.map(c => c.id), id).toEqual(de(id).checks.map(c => c.id));
      expect(en(id).checks.map(c => c.verletztWenn), id).toEqual(de(id).checks.map(c => c.verletztWenn));
      expect(en(id).eingaben.length, id).toBe(de(id).eingaben.length);
    }
  });

  it("Paket lk12: neue Lagen, Interventionswahl und Bestand, alles im Katalog", () => {
    const p = EVAL_VORGABEN.lk12;
    expect(p).toBeTruthy();
    for (const id of NEU) expect(p.szenarien).toContain(id);
    for (const id of p.szenarien) expect(de(id), id).toBeTruthy();
    expect(p.szenarien).toContain("KRIS-01");
    expect(p.szenarien).toContain("AUS-05");
  });
});
