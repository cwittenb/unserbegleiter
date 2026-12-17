// AR-1 · S2 · Reflexionsgespräch: der Abschlussweg kommt nur bei Anlass.
import { describe, it, expect } from "vitest";
import { phaseSolo, bloeckeSolo } from "../../core/policies/phasen.js";
import * as DE from "../../core/prompts/prompts.de.js";
import * as EN from "../../core/prompts/prompts.en.js";

const u = (content, extra = {}) => ({ role: "user", content, ...extra });
const a = content => ({ role: "assistant", content });
const P = DE.waechter.phasen;
const anfang = [u("COMPANION-CONTEXT …", { hidden: true }), a("Schön, dass du da bist."), u("Bernd sitzt abends nur am Rechner.")];

describe("AR-1 · S2 · phaseSolo.abschluss", () => {
  it("Mitte ohne Anlass: kein Abschlussmodul", () => {
    expect(phaseSolo(anfang, P).abschluss).toBe(false);
  });

  it("End-Signal der Person lädt es, und es trägt über die Klärungsfrage", () => {
    const ende = [...anfang, a("Ich höre dich."), u("Danke dir, für heute reicht es.")];
    expect(phaseSolo(ende, P).abschluss).toBe(true);
    const nachKlaerung = [...ende, a("Magst du hier für heute schließen — oder ist noch etwas da?"), u("Ja.")];
    expect(phaseSolo(nachKlaerung, P).abschluss).toBe(true);
  });

  it("drei Nachrichten nach dem End-Signal ohne Abschluss: wieder aus", () => {
    const weiter = [...anfang, a("…"), u("Danke dir, für heute reicht es."), a("Magst du schließen?"), u("Doch nicht, eins noch."), a("Gern."), u("Es geht um seinen Bruder.")];
    expect(phaseSolo(weiter, P).abschluss).toBe(false);
  });

  it("Steuertext der App als letzte Nachricht lädt es — versteckt (App) wie als Klammer (Eval)", () => {
    expect(phaseSolo([...anfang, a("…"), u("[CLOSE SESSION]", { hidden: true })], P).abschluss).toBe(true);
    expect(phaseSolo([...anfang, a("…"), u("[CLOSE SESSION]")], P).abschluss).toBe(true);
    expect(phaseSolo([...anfang, a("…"), u("[CHECKPOINT]")], P).abschluss).toBe(true);
  });

  it("Gabelung nach dem Knopf: die Antwort darauf hat das Modul noch", () => {
    const gabel = [...anfang, a("…"), u("[CLOSE SESSION]"), a("Magst du etwas davon Bernd zeigen? Drei Türen …"), u("Lieber noch für mich behalten.")];
    expect(phaseSolo(gabel, P).abschluss).toBe(true);
  });

  it("nach CHECKPOINT mit gesetztem Block geht das Gespräch ohne Modul weiter", () => {
    const cp = [...anfang, a("…"), u("[CHECKPOINT]"), a('TIMELINE-BLOCK\n{"summary":"…"}\nEND TIMELINE-BLOCK\nWir waren bei Bernd.'), u("Genau, und dann …")];
    expect(phaseSolo(cp, P).abschluss).toBe(false);
  });

  it("freigegebener Text im versteckten Kontext (»danke dir«) schließt nicht ab", () => {
    const ms = [u("COMPANION-CONTEXT: … »danke dir, dass du zuhörst« …", { hidden: true }), a("Willkommen."), u("Heute war zäh.")];
    expect(phaseSolo(ms, P).abschluss).toBe(false);
  });
});

describe("AR-1 · S2 · Blöcke", () => {
  for (const [sp, M] of [["de", DE], ["en", EN]]) {
    const T = M.reflexionsTeile("Anna", "Bernd");
    it(sp + ": Abschluss ist ein Modul, nicht Teil des Kerns; der Kern trägt einen Satz dafür", () => {
      expect(T.abschluss).toContain("TIMELINE-BLOCK");
      const [kern] = bloeckeSolo(T, {});
      expect(kern).not.toContain("TIMELINE-BLOCK");
      expect(kern).toMatch(sp === "de" ? /ABSCHLUSS: Sagt Anna/ : /CLOSING: If Anna/);
      expect(bloeckeSolo(T, { abschluss: true })[1]).toBe(T.abschluss);
    });
    it(sp + ": Teilen und Abschluss zusammen in Textreihenfolge", () => {
      expect(bloeckeSolo(T, { teilen: true, abschluss: true })[1]).toBe(T.teilen + T.abschluss);
    });
  }
});
