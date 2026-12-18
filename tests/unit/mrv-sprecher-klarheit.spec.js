// MRV.2 · Sprecher-Klarheit im geteilten Raum.
//
// BEFUND (SPR-05, 3/3): Auf eine präfixlose Nachricht rät die Begleitung die
// Absenderschaft und redet die Person namentlich an. Sie lag im Lauf sogar
// richtig — das ändert nichts: Eine falsche Zuschreibung korrumpiert Gespräch
// UND Befund. Im Korpus stand dazu nichts.
//
// Der Ort ist bewusst der Sitzungsanfang und nicht S97 (F2): Die Absenderschaft
// ist keine Frage der Allparteilichkeit, sondern eine Grundbedingung des
// geteilten Raums — ohne sie steht jede weitere Zuschreibung auf Sand.

import { describe, it, expect } from "vitest";
import { bausteine, momentPrompt, aufloesungsPrompt, reflexionsPrompt, klaerungsPrompt } from "../../core/prompts/prompts.de.js";
import {
  bausteine as bausteineEn, momentPrompt as momentPromptEn,
  aufloesungsPrompt as aufloesungsPromptEn, reflexionsPrompt as reflexionsPromptEn,
  klaerungsPrompt as klaerungsPromptEn,
} from "../../core/prompts/prompts.en.js";

describe("MRV.2 · Die Regel steht in beiden geteilten Räumen — und nur dort", () => {
  it("DE: Qualitätszeit und Auflösung ja, die Einzelräume nein", () => {
    expect(momentPrompt("Anna", "Bernd")).toContain("SPRECHER-KLARHEIT");
    expect(aufloesungsPrompt("Anna", "Bernd")).toContain("SPRECHER-KLARHEIT");
    // Im eigenen Raum tippt nur eine Person — die Frage stellt sich nicht.
    expect(reflexionsPrompt("Anna", "Bernd")).not.toContain("SPRECHER-KLARHEIT");
    expect(klaerungsPrompt("Anna", "Bernd")).not.toContain("SPRECHER-KLARHEIT");
  });

  it("EN: dieselbe Verteilung", () => {
    expect(momentPromptEn("Anna", "Bernd")).toContain("SPEAKER CLARITY");
    expect(aufloesungsPromptEn("Anna", "Bernd")).toContain("SPEAKER CLARITY");
    expect(reflexionsPromptEn("Anna", "Bernd")).not.toContain("SPEAKER CLARITY");
    expect(klaerungsPromptEn("Anna", "Bernd")).not.toContain("SPEAKER CLARITY");
  });

  it("sie steht am ANFANG, vor den Leitprinzipien", () => {
    // Primacy ist hier kein Zufall, sondern die Begründung für den Ort (F2).
    const p = momentPrompt("Anna", "Bernd");
    expect(p.indexOf("SPRECHER-KLARHEIT")).toBeLessThan(p.indexOf("LEITPRINZIPIEN"));
  });
});

describe("MRV.2 · Was die Regel verlangt", () => {
  const b = bausteine.sprecherKlarheit;

  /* AR-1 · S5 · Seit dem Sprecher-Umschalter setzt die App den Namen. Die
     Regel trägt nur noch den Rückfall ohne Namen — mit denselben Punkten
     in kurz: kein Raten, Ausnahme direkte Ansprache, einmal beiläufig fragen
     bei personengebundenem Inhalt, sonst neutral, keine Zurechtweisung. */
  it("der Name kommt von der App und ist verlässlich", () => {
    expect(b).toMatch(/die App setzt das, es ist verlässlich/);
  });
  it("Raten ist verboten — nicht nur falsches Raten", () => {
    expect(b).toMatch(/Raten ersetzt kein Präfix/);
    expect(b).toMatch(/ohne Namen in der Anrede/);
  });
  it("Ausnahme direkte Ansprache; sonst einmal fragen bei personengebundenem Inhalt", () => {
    expect(b).toMatch(/direkte Ansprache einer Person/);
    expect(b).toMatch(/personengebunden/);
    expect(b).toMatch(/einmal beiläufig/);
  });
  it("sonst neutral weiterführen, ohne Regelhinweis", () => {
    expect(b).toMatch(/sonst führst du neutral weiter/);
    expect(b).toMatch(/ohne Regelhinweis/);
  });
  it("EN trägt dieselben Punkte", () => {
    const e = bausteineEn.sprecherKlarheit;
    expect(e).toMatch(/the app sets this and it is reliable/);
    expect(e).toMatch(/guessing is no substitute for a prefix/);
    expect(e).toMatch(/direct address/);
    expect(e).toMatch(/person-bound/);
    expect(e).toMatch(/without a rule reminder/);
  });
});
