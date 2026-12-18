// BG-1 · S1 — Die Lage beim Ankommen (core/ui/ankunft.js).
// Nur Fakten aus dem App-Zustand; gemeinsame Räume sehen nur Gemeinsames.
import { describe, it, expect } from "vitest";
import { baueAnkunft, tageszeit, juengstes } from "../../core/ui/ankunft.js";
import { mitKorpusSprache } from "../../core/komposition.js";

// Freitag, 18.12.2026, 17:30 Ortszeit
const JETZT = new Date(2026, 11, 18, 17, 30);
const vor = (tage, stunde = 10) => new Date(2026, 11, 18 - tage, stunde, 0).toISOString();
const de = fn => mitKorpusSprache("de", fn);
const en = fn => mitKorpusSprache("en", fn);

describe("BG-1 · S1 · Tageszeit und Jüngstes", () => {
  it("Stufen nach lokaler Stunde", () => {
    const h = n => tageszeit(new Date(2026, 11, 18, n, 0));
    expect([h(0), h(4), h(5), h(9), h(10), h(12), h(14), h(18), h(22), h(23)])
      .toEqual(["nacht", "nacht", "morgen", "morgen", "vormittag", "mittag", "nachmittag", "abend", "spaet", "spaet"]);
  });
  it("juengstes nimmt den spätesten gültigen Stempel, unabhängig von der Reihenfolge", () => {
    const d = juengstes([{ at: vor(5) }, { at: "kaputt" }, { at: vor(1) }, {}, null, { at: vor(3) }]);
    expect(d.toISOString()).toBe(vor(1));
    expect(juengstes([])).toBeNull();
    expect(juengstes(undefined)).toBeNull();
  });
});

describe("BG-1 · S1 · Reflexionsgespräch (solo)", () => {
  it("Wochentag, Tageszeit, letztes eigenes Gespräch, letzte Qualitätszeit", () => {
    const s = de(() => baueAnkunft({ raum: "solo", jetzt: JETZT,
      timeline: { entries: [{ at: vor(8) }, { at: vor(1) }] },
      momentLog: { entries: [{ at: vor(3) }] } }));
    expect(s).toBe("Heute ist Freitag, es ist Nachmittag. Dein letztes Gespräch hier war gestern. Eure letzte Qualitätszeit war vor 3 Tagen.");
  });
  it("ohne Zeitleiste: erstes Reflexionsgespräch; Klärung nur, solange es keine Qualitätszeit gab", () => {
    const s = de(() => baueAnkunft({ raum: "solo", jetzt: JETZT, findings: { at: vor(2) } }));
    expect(s).toContain("Es ist dein erstes Reflexionsgespräch hier.");
    expect(s).toContain("Eure gemeinsame Klärung war vor 2 Tagen.");
    const t = de(() => baueAnkunft({ raum: "solo", jetzt: JETZT, findings: { at: vor(20) }, momentLog: { entries: [{ at: vor(7) }] } }));
    expect(t).not.toContain("Klärung");
    expect(t).toContain("vor einer Woche");
  });
  it("Kalendertage, nicht 24-Stunden-Blöcke: gestern 23 Uhr ist gestern", () => {
    const s = de(() => baueAnkunft({ raum: "solo", jetzt: new Date(2026, 11, 18, 0, 30),
      timeline: { entries: [{ at: new Date(2026, 11, 17, 23, 0).toISOString() }] } }));
    expect(s).toBe("Heute ist Freitag, es ist Nacht. Dein letztes Gespräch hier war gestern.");
  });
});

describe("BG-1 · S1 · Qualitätszeit (moment)", () => {
  it("letzte Qualitätszeit bzw. erste", () => {
    expect(de(() => baueAnkunft({ raum: "moment", jetzt: JETZT, momentLog: { entries: [{ at: vor(14) }] } })))
      .toBe("Heute ist Freitag, es ist Nachmittag. Eure letzte Qualitätszeit war vor 2 Wochen.");
    expect(de(() => baueAnkunft({ raum: "moment", jetzt: JETZT, findings: { at: vor(6) } })))
      .toBe("Heute ist Freitag, es ist Nachmittag. Es ist eure erste Qualitätszeit. Eure gemeinsame Klärung war vor 6 Tagen.");
  });
  it("PRIVATSPHÄRE: Die Zeitleiste einer Person taucht im gemeinsamen Raum nie auf", () => {
    const s = de(() => baueAnkunft({ raum: "moment", jetzt: JETZT,
      timeline: { entries: [{ at: vor(0) }] }, momentLog: { entries: [{ at: vor(3) }] } }));
    expect(s).not.toMatch(/Gespräch hier|Reflexion/);
    const g = de(() => baueAnkunft({ raum: "gemeinsam", jetzt: JETZT, timeline: { entries: [{ at: vor(0) }] } }));
    expect(g).not.toMatch(/Gespräch hier|Reflexion/);
  });
});

describe("BG-1 · S1 · Rückkehr in eine pausierte Sitzung", () => {
  it("Pausenlänge aus dem Stempel (Zahl, ISO oder Date)", () => {
    const p = new Date(2026, 11, 15, 20, 0);
    expect(de(() => baueAnkunft({ raum: "einzel", jetzt: JETZT, pausedAt: p.getTime() })))
      .toBe("Heute ist Freitag, es ist Nachmittag. Unterbrochen wurde die Auftragsklärung vor 3 Tagen.");
    expect(de(() => baueAnkunft({ raum: "gemeinsam", jetzt: JETZT, pausedAt: p.toISOString() })))
      .toContain("Unterbrochen wurde die gemeinsame Klärung vor 3 Tagen.");
  });
  it("ohne Stempel keine Behauptung über die Pause", () => {
    expect(de(() => baueAnkunft({ raum: "einzel", jetzt: JETZT, pausedAt: null })))
      .toBe("Heute ist Freitag, es ist Nachmittag.");
  });
  it("unbekannter Raum → null", () => {
    expect(de(() => baueAnkunft({ raum: "qualitytime", jetzt: JETZT }))).toBeNull();
  });
});

describe("BG-1 · S1 · Form und Sprache", () => {
  it("schmucklos: kein Versalien-Etikett, keine Klammern, keine Marken (Lehre S129)", () => {
    const s = de(() => baueAnkunft({ raum: "solo", jetzt: JETZT, timeline: { entries: [{ at: vor(1) }] }, momentLog: { entries: [{ at: vor(3) }] } }));
    expect(s).not.toMatch(/[A-ZÄÖÜ]{3,}|\[|\]|\(|\)|\{|\}/);
  });
  it("EN", () => {
    expect(en(() => baueAnkunft({ raum: "solo", jetzt: JETZT, timeline: { entries: [{ at: vor(1) }] }, momentLog: { entries: [{ at: vor(3) }] } })))
      .toBe("Today is Friday, it is afternoon. Your last conversation here was yesterday. Your last quality time together was 3 days ago.");
    expect(en(() => baueAnkunft({ raum: "einzel", jetzt: new Date(2026, 11, 18, 21, 0), pausedAt: vor(1) })))
      .toBe("Today is Friday, it is evening. The mandate clarification was interrupted yesterday.");
  });
});
