// AP-1 · Auftragspflege (mit GOAL-BLOCK) als Modul der Qualitätszeit.
// Geladen die ganze Sitzung bei aufzudeckender Prozessreflexion oder Ziel-Kandidat
// (Entscheidung Cars10 28.12.2026, F1), ab dem Abschluss, ab der Startwert-Erhebung
// und ab einem Auftrags-Wort der Person (klebend bis zum GOAL-BLOCK).
import { describe, it, expect } from "vitest";
import { phaseMoment, bloeckeMoment, auftragAktiv, AUFTRAG_FENSTER } from "../../core/policies/phasen.js";
import { AUFTRAG_MUSTER, AUFTRAGS_KONTEXT_MUSTER } from "../../core/korpus/de/signale.js";
import * as D from "../../core/korpus/de/sessions.js";
import * as E from "../../core/korpus/en/sessions.js";
import { waechter as WD } from "../../core/korpus/de/policies.js";
import { waechter as WE } from "../../core/korpus/en/policies.js";
import { baueMomentKontext } from "../../core/ui/sessions.js";
import { formatiereMessrunde } from "../../core/ui/prozess.js";

const u = (content, extra = {}) => ({ role: "user", content, ...extra });
const a = content => ({ role: "assistant", content });
const S = WD.phasen;
const START = [u("CHOICE-RESULT: connect=Direkt einsteigen"), a("Dann steigen wir ein. [[META-REVEALED]]")];

describe("AP-1 · Auslöser in den Worten der Person", () => {
  const treffer = [
    "Den Auftrag mit dem Abend würde ich gern ruhen lassen.",
    "Können wir unsere Aufträge mal anschauen?",
    "Ich glaube, unser Ziel passt nicht mehr.",
    "Lass uns das erst mal auf Eis legen.",
    "Das Vorhaben mit dem Sport können wir abhaken.",
    "I'd like to put this goal on hold.",
    "Can we let it rest for now?",
  ];
  const keine = [
    "Unser Abend am Donnerstag war richtig schön.",
    "Ich bin beauftragt worden, das zu erledigen.",
    "Du hörst mir nie zu, wenn ich von der Arbeit erzähle.",
    "We had a lovely evening together.",
  ];
  for (const t of treffer) it("Treffer: " + t, () => expect(AUFTRAG_MUSTER.test(t)).toBe(true));
  for (const t of keine) it("kein Treffer: " + t, () => expect(AUFTRAG_MUSTER.test(t)).toBe(false));
  it("DE und EN teilen dasselbe Muster (eine Quelle)", () => {
    expect(WE.phasen.auftrag).toBe(WD.phasen.auftrag);
    expect(WE.phasen.auftragsKontext).toBe(WD.phasen.auftragsKontext);
  });
});

describe("AP-1 · Auslöser im App-Kontext", () => {
  const goals = { items: [{ id: "AG1", art: "shared", status: "active", text: "Ein fester Abend pro Woche" }] };
  const ohne = baueMomentKontext({ goals, agenda: { items: [] }, momentLog: null, messrunde: null, sharings: [] }, "Anna", "Bernd");
  const runde = { values: { A: { wesen: 6, fit: { AG1: 3 } }, B: { wesen: 7, fit: { AG1: 4 } } } };
  const mit = baueMomentKontext({ goals, agenda: { items: [] }, momentLog: null, messrunde: formatiereMessrunde(runde, "Anna", "Bernd"), sharings: [] }, "Anna", "Bernd");
  const kandidat = baueMomentKontext({ goals, agenda: { items: [{ state: "open", by: "Anna", text: "Sonntags spazieren", zielKandidat: true }] }, momentLog: null, messrunde: null, sharings: [] }, "Anna", "Bernd");
  it("ohne ausstehende Runde: kein Treffer („keine ausstehend“)", () => expect(AUFTRAGS_KONTEXT_MUSTER.test(ohne)).toBe(false));
  it("aufzudeckende Prozessreflexion: Treffer", () => expect(AUFTRAGS_KONTEXT_MUSTER.test(mit)).toBe(true));
  it("Ziel-Kandidat auf der Agenda: Treffer", () => expect(AUFTRAGS_KONTEXT_MUSTER.test(kandidat)).toBe(true));
  it("nachgereichte Runde, Startwert-Marke und -Ergebnis: Treffer", () => {
    expect(AUFTRAGS_KONTEXT_MUSTER.test("META-REFLECTION jetzt bereit (nachgereicht …")).toBe(true);
    expect(AUFTRAGS_KONTEXT_MUSTER.test("META-REFLECTION now ready (submitted late …")).toBe(true);
    expect(AUFTRAGS_KONTEXT_MUSTER.test("Gut, dann erheben wir die Startwerte.\n[[BASELINE]]")).toBe(true);
    expect(AUFTRAGS_KONTEXT_MUSTER.test("BASELINE-RESULT: Anna=4, Bernd=5")).toBe(true);
  });

  it("Phase: ganze Sitzung bei Runde im Kontext, auch ohne Auftrags-Wort", () => {
    const ms = [u(mit, { hidden: true }), ...START, u("Anna: Wir haben einen schönen Abend gehabt.")];
    expect(phaseMoment(ms, S).auftrag).toBe(true);
    expect(phaseMoment([u(ohne, { hidden: true }), ...START, u("Anna: Wir haben einen schönen Abend gehabt.")], S).auftrag).toBe(false);
  });
});

describe("AP-1 · Kleben und Ende", () => {
  it("ab dem Auftrags-Wort, bis ein GOAL-BLOCK kam", () => {
    const ms = [...START, u("Anna: Den Auftrag würde ich gern ruhen lassen."), a("Bernd, wie ist das für dich?"), u("Bernd: Ja, einverstanden.")];
    expect(phaseMoment(ms, S).auftrag).toBe(true);
    const fertig = [...ms, a("Dann lassen wir ihn ruhen.\nGOAL-BLOCK\n{\"changes\":[]}\nEND GOAL-BLOCK"), u("Anna: Gut.")];
    expect(phaseMoment(fertig, S).auftrag).toBe(false);
  });

  it("endet nach AUFTRAG_FENSTER Nachrichten ohne neuen Treffer", () => {
    let ms = [...START, u("Anna: Unser Ziel passt nicht mehr ganz.")];
    for (let i = 0; i < AUFTRAG_FENSTER; i++) ms = [...ms, a("Mhm."), u("Bernd: weiter " + i)];
    expect(auftragAktiv(ms, S, false)).toBe(true);
    ms = [...ms, a("Mhm."), u("Bernd: noch weiter")];
    expect(auftragAktiv(ms, S, false)).toBe(false);
  });

  it("versteckter Kontext mit „GOALS“ zählt nicht als Wort der Person (PRV-12a)", () => {
    const ms = [u("MOMENT-CONTEXT …\nGOALS:\n- AG1 (shared, active): Ein fester Abend", { hidden: true }), ...START, u("Anna: Hallo.")];
    expect(phaseMoment(ms, S).auftrag).toBe(false);
  });

  it("ab dem Abschluss immer", () => {
    expect(phaseMoment([...START, u("Anna: Danke euch, lass uns hier einen Punkt machen.")], S).auftrag).toBe(true);
    expect(phaseMoment([...START, u("[CLOSE MOMENT]")], S).auftrag).toBe(true);
  });

  it("ohne Signal im Korpus: wie vor AP-1 immer dabei (Rückfall)", () => {
    expect(auftragAktiv([...START, u("Anna: Hallo.")], { ende: S.ende }, false)).toBe(true);
  });
});

describe("AP-1 · Kern und Modul", () => {
  for (const [sp, M] of [["de", D], ["en", E]]) {
    const T = { ...M.momentTeile("Anna", "Bernd"), rahmen: M.THEMEN_RAHMEN };
    it(sp + ": Kern ohne GOAL-BLOCK und Zustimmungs-Grammatik, mit Kern-Rest; Modul trägt beides", () => {
      const kern = bloeckeMoment(T, {})[0];
      expect(kern).not.toContain("GOAL-BLOCK");
      expect(kern).not.toMatch(/ZUSTIMMUNGS-GRAMMATIK|CONSENT GRAMMAR/);
      expect(kern).toMatch(sp === "de" ? /AUFTRÄGE: Gemeinsame Aufträge ändern sich nur mit dem ausdrücklichen Okay beider/ : /GOALS: Shared Goals change only with the explicit okay of both/);
      expect(T.auftrag).toContain("GOAL-BLOCK\n");
      expect(T.auftrag).toMatch(/\[\[BASELINE\]\]/);
      expect(kern).not.toContain("<!--");
    });
    it(sp + ": Modul steht vor den Phasenmodulen (wie früher am Kernende)", () => {
      const [, modul] = bloeckeMoment(T, { aufdeckung: true, auftrag: true, abschluss: true });
      expect(modul).toBe(T.auftrag + T.aufdeckung + T.abschluss);
    });
  }
});
