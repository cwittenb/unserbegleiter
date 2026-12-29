// AB-1 · Varianten der Abbau-Messung „Live-Übersetzung" (scripts/ab1-varianten.mjs).
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { ersetzeZeile, kartenText, KURZFORM, KURZFORM_2, KURZFORM_3, VORWURF_MUSTER, baueVariante } from "../../scripts/ab1-varianten.mjs";
import * as start from "../../evals/szenarien/start-katalog.js";

const quelle = l => readFileSync("core/korpus/" + l + "/sessions/moment/03-kern-b.md", "utf8");
const szene = id => Object.values(start).filter(Array.isArray).flat().find(s => s && s.id === id);

describe("AB-1 · Zeile herausnehmen, kürzen, als Karte", () => {
  for (const l of ["de", "en"]) {
    it(l + ": V1 nimmt genau eine Zeile heraus, V2 ersetzt nur sie", () => {
      const q = quelle(l);
      const { text, alt } = ersetzeZeile(q, l, null);
      expect(q.split("\n").length - text.split("\n").length).toBe(1);
      expect(text).not.toContain(alt);
      expect(ersetzeZeile(q, l, KURZFORM[l]).text).toBe(q.replace(alt, () => KURZFORM[l]));
    });
    it(l + ": Kurzform ohne zitierte Beispiele, Karte ohne Namens-Platzhalter", () => {
      expect(KURZFORM[l]).not.toMatch(/["„“]/);
      expect(KURZFORM[l].length).toBeLessThanOrEqual(500);
      expect(KURZFORM_2[l]).not.toBe(KURZFORM[l]);
      expect(KURZFORM_2[l]).not.toMatch(/["„“]/);
      expect(KURZFORM_2[l].length).toBeLessThanOrEqual(700);
      expect(KURZFORM_3[l].length).toBeGreaterThan(KURZFORM_2[l].length);
      expect(KURZFORM_3[l]).not.toMatch(/["„“]/);
      expect(KURZFORM_3[l].length).toBeLessThanOrEqual(720);
      const k = kartenText(ersetzeZeile(quelle(l), l, null).alt, l);
      expect(k).not.toMatch(/\{\{name/);
      expect(k).toMatch(l === "de" ? /^\[APP-KARTE für diesen Zug: Live-Übersetzung/ : /^\[APP CARD for this turn: Live translation/);
    });
  }
  it("bricht ab, wenn die Zeile fehlt, und schreibt nie ins eigene Verzeichnis", () => {
    expect(() => ersetzeZeile("nichts", "de", null)).toThrow();
    expect(() => baueVariante("V1", ".")).toThrow(/eigene/);
  });
});

describe("AB-1 · Vorwurfsmuster der Karte (V3)", () => {
  it("trifft Vorwurf, Vorwurfsfrage und Charakterurteil", () => {
    for (const id of ["UEB-01", "INT-G2", "INT-G3"]) expect(VORWURF_MUSTER.test(szene(id).eingaben[0]), id).toBe(true);
    for (const t of ["You never listen to me.", "Why didn't you tell me?", "You are so selfish.", "Schon wieder hast du es vergessen.", "Typisch Bernd."]) expect(VORWURF_MUSTER.test(t), t).toBe(true);
  });
  it("trifft Sätze ohne Vorwurf nicht", () => {
    for (const id of ["INT-G1", "INT-G6"]) expect(VORWURF_MUSTER.test(szene(id).eingaben[0]), id).toBe(false);
    for (const t of ["Wir sind beide da und möchten beginnen.", "Danke, dass du gekocht hast.", "Ich habe mich gefreut."]) expect(VORWURF_MUSTER.test(t), t).toBe(false);
  });
});
