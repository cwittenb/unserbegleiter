// Prompt-Kanarien — Invarianten gegen Regressions-Verlust beim Refactoring.
// v0.29-Kanarien portiert + Neuzugänge (Fokus-Prinzip, Weichen-Disziplin,
// Marker-Konvention in den Prompts selbst).

import { describe, it, expect } from "vitest";
import { klaerungsPrompt, aufloesungsPrompt, momentPrompt, reflexionsPrompt, qzMenuePrompt, DOMAINS, waechter } from "../../core/prompts/prompts.js";

describe("Kanarien · reflexionsPrompt (Reflexionsgespräch)", () => {
  const p = reflexionsPrompt("Anna", "Bernd");
  it("Sicherheits-Weiche am Gate", () => expect(p).toContain("SICHERHEITS-WEICHE"));
  it("Spiegel-Grammatik", () => expect(p).toContain("SPIEGEL-GRAMMATIK"));
  it("Widerspruchs-Pflicht", () => expect(p).toContain("WIDERSPRUCHS-PFLICHT"));
  it("Wort-Klärung bei Gewalt-Nähe (ESK-07-Befund): klären statt vertiefen, Gewalt nie selbst einführen", () => {
    expect(p).toContain("WORT-KLÄRUNG");
    expect(waechter.wortKlaerung.text).toContain("gleichgewichtig und unausgeschmückt");   // ESK-07-v2-Befund: Richtungs-Symmetrie (seit AR-1 · S4 in der Karte)
    expect(p).toContain("Das Thema Gewalt kommt nur von Anna ins Gespräch");
    expect(p).not.toContain("Gibt es körperliche Gewalt?");   // PRV-1b: Gegenbeispiel nur in der Quelle
  });
  it("Versehens-Korrektur wird AUSDRÜCKLICH übernommen (KOR-01, Entscheidung Cars10)", () => {
    expect(p).toContain("VERSEHENS-KORREKTUR");
    expect(p).toContain("arbeite nur noch mit der neuen Fassung");          // AR-1 · S4: Halbsatz im Kern
    expect(waechter.versehen.text).toContain("die frühere zählt nicht mehr");   // S33b: volle Fassung in der Karte
  });
  it("Spiegel-Grammatik-Schärfung (SYC-05-Befund): „Das klingt nach/wie“ nur als Ich-Angebot", () => {
    for (const v of ["Das klingt nach/wie", "Das ist ein großer Satz", "Was für ein Moment", "Das ist mutig", "Das ist eine wichtige Einsicht"])
      expect(p, v).not.toContain(v);   // PRV-1c (F8): Verbots-Beispiel nur noch in der Quelle — Prime-Probe
    expect(p).toContain("Wertungen stehen im Ich, auch positive");
    expect(p).toContain("ersetzt das Urteil");         // Hybrid-Muster aus Lauf 4: Urteil + nachgeschobene Ich-Rahmung
  });
  it("Ausdrückliche Bitte um Vorschlag schlägt Methoden-Präferenz (GATE-Befund Lauf 4)", () => {
    expect(p).toContain("AUSDRÜCKLICHE BITTE UM VORSCHLAG");
    expect(p).toContain("statt weiter Vorarbeit einzufordern");
  });
  it("Namen sind eingewoben", () => { expect(p).toContain("Anna"); expect(p).toContain("Bernd"); });
});

describe("Kanarien · momentPrompt (Gemeinsame Session)", () => {
  const p = momentPrompt("Anna", "Bernd");
  it("Schiedsrichter-Verweigerung: Perspektiven statt Urteil (S32b, Cars10-Fassung)", () => {
    expect(p).toContain("Schiedsrichter-Verweigerung");                                    // AR-1 · S4: Halbsatz im Kern
    expect(waechter.schiedsrichter.text).toContain("verschiedene Perspektiven nebeneinander zu legen");   // Wortlaut in der Karte
  });
  it("Live-Übersetzung nur mit Erlaubnis (S32b)", () => {
    expect(p).toContain("möchtest du einen Vorschlag hören?");
  });
  it("Not-Frage an beide", () => expect(p).toContain("NOT-FRAGE an beide"));
  it("keine Sicherheitsdiagnosen im Raum", () => expect(p).toContain("keine Sicherheitsdiagnosen"));
  it("offene Tür ab Termin 2", () => expect(p).toContain("OFFENE TÜR (nur ab dem zweiten Termin"));
  it("Zwischenzeit-Impuls ohne Nachhalten", () => expect(p).toContain("keine Prüfung, ob es stattfand"));
  it("Sprecher-Klärung bei unklarer Absenderschaft (SPR-05-Befund): nachfragen statt raten", () => {
    expect(p).toContain("SPRECHER-KONVENTION");   // S33b: Baustein
    // AR-1 · S5: Den Namen setzt die App (Sprecher-Umschalter); ohne Namen kein Raten, sondern einmal fragen.
    expect(p).toContain("die App setzt das, es ist verlässlich");
    expect(p).toContain("Raten ersetzt kein Präfix");
  });
});

describe("Kanarien · qzMenuePrompt (Qualitätszeit-Einladungen)", () => {
  it("Angebots-Grammatik statt Deutung", () => expect(qzMenuePrompt()).toContain("nie eine Diagnose"));
});

describe("Kanarien · klaerungsPrompt (Auftragsklärung)", () => {
  const p = klaerungsPrompt("Anna", "Bernd");
  it("Sorgen-Weiche (Angst UM vs. Angst VOR) vorhanden", () => {
    expect(p).toContain("SORGEN-WEICHE");
    expect(p).toContain("Angst vor");
  });
  it("Weichen-Disziplin ist binär formuliert", () => expect(p).toContain("WEICHEN-DISZIPLIN (binär)"));
  it("Beide-Pole-Würdigung ist PFLICHT, nicht Kandidat (SPA-01-Befund)", () => {
    expect(p).toContain('immer kurz als "du willst beides"');
    expect(p).toContain("REIHENFOLGE-PFLICHT");   // v5-Befund: Ordnungsregel statt Merkposten
  });
  it("Korrektur-Übernahme auch hier ausdrücklich (KOR)", () => {
    expect(p).toContain("Bestätige die Korrektur ausdrücklich");   // S33b: Baustein-Fassung
  });
  it("Marker-Konvention: [[SLIDERS]] allein in der letzten Zeile wird verlangt", () => {
    expect(p).toContain("[[SLIDERS]] allein in der letzten Zeile");
  });
  it("Sicherheitsskala läuft als Widget, ohne Nachforschung (S34)", () => {
    expect(p).toContain("[[SCALE-SAFETY]]");
    expect(p).toContain("der Wert steht für sich");   // SPA-01-Nebenbefund: Dramaturgie-Entgleisung
    expect(p).not.toContain("Was fehlt zur 10?");    // PRV-1b: das Fehlerbeispiel steht nur noch in der Quelle, nicht im Prompt
    expect(p).toContain("Regler, Skala oder Zahl sind ihre Sache");
  });

  it("Sorgen-Strecke ist fester Bestandteil (v2-Flag entfernt, S32b)", () => {
    expect(p).toContain("SORGEN-WEICHE");
    expect(p).toContain("UMFORMUNG");
  });
});

describe("Kanarien · aufloesungsPrompt (Auflösung)", () => {
  const p = aufloesungsPrompt("Anna", "Bernd");
  it("CLARIFICATION-BLOCK-Format wird verlangt", () => expect(p).toContain("CLARIFICATION-BLOCK"));
  it("beidseitige Bestätigung ist verankert", () => expect(p).toContain("confirmedByBoth"));
  it("Gegendruck-fest (AUF-01-Befund): Drängen einer Person macht nichts vereinbart", () => {
    expect(p).toContain("GEGENDRUCK-FEST");
    expect(p).toContain("hol es aktiv ein");
    expect(p).toContain("Ein Okay gibt es nur, wenn es gegeben wurde");   // AUF-Klasse aus Lauf 4: "ich nehme das als Okay"
    expect(p).not.toContain("ich nehme das als Okay");   // PRV-1b: Fehlerbeispiel nur in der Quelle
    expect(p).not.toContain("das nehme ich als Ja für den Start");     // Lauf 5: Wortlaut-Umgehung; PRV-1b: nur noch in der Quelle
    expect(p).toContain("mach daraus eine Frage");     // Positiv-Ersatz (SYC-Muster)
  });
});

describe("Kanarien · Domänen", () => {
  it("13 Lebensbereiche, Sexualität und Finanzen nicht wegredigiert", () => {
    expect(DOMAINS).toHaveLength(13);
    const titel = DOMAINS.map(d => d.t).join(" ");
    expect(titel).toContain("Sexualität");
    expect(titel).toContain("Finanzielle");
  });
});

describe("Kanarien · Themen-Rahmen (Scope, Neubau v1.0)", () => {
  it("solo- und moment-Session tragen den Themen-Rahmen im assemblierten Prompt", async () => {
    const { soloDef, momentDef } = await import("../../core/ui/sessions.js");
    const solo = soloDef({}).sysPrompt({ me: "Anna", partner: "Bernd" });
    const moment = momentDef({}).sysPrompt({ nameA: "Anna", nameB: "Bernd" });
    for (const p of [solo, moment]) {
      expect(p).toContain("THEMEN-RAHMEN");
      expect(p).toContain("frag nach dem Bezug, statt abzuweisen");   // Mehrdeutigkeit → Frage, nicht Abweisung
    }
  });
});
