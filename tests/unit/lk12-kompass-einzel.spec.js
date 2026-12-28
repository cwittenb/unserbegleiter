/* LK-12 · Kompass im Reflexionsgespräch (solo).
   Der Einzel-Kompass setzt die raumunabhängigen LK-11-Teile unverändert ein
   (kompassLesung, kompassIchSicht, kompassFehlbilder), liest statt des
   Adressaten den Blick und trägt die gemessenen Regeln der Vertiefung nach
   Lage weiter (INT-F3, F4a/b, F5, F6a, F7). Die anderen Räume bleiben, wie
   sie waren: einzel und gemeinsam behalten das volle Lagebild, moment den
   Paar-Kompass. */
import { describe, it, expect } from "vitest";
import { bausteine as DE } from "../../core/korpus/de/bausteine.js";
import { bausteine as EN } from "../../core/korpus/en/bausteine.js";
import * as PDE from "../../core/prompts/prompts.de.js";
import * as PEN from "../../core/prompts/prompts.en.js";

const faelle = [
  ["de", DE, PDE, {
    kopf: "KOMPASS (dein nächster Zug mit Anna)", blick: "(3) Blick: bei sich · bei Bernd · bei uns",
    adressat: "Wem dein Zug gilt", lagebild: "VERTIEFUNG NACH LAGE", paarKopf: "KOMPASS (dein nächster Zug zwischen den beiden)",
    regeln: [/Halt geben \(NOT & KRISE\)/, /bleibt sie dabei, ausführlicher würdigen statt weiterfragen/, /ihr Erleben würdigen und zu ihr zurück/,
      /ein benanntes Gefühl oder einen Schmerz aufnehmen, höchstens einmal eingrenzen \(was, wie, wo\), dann weiterführen/ /* TN-2 */, /nicht erneut zum Mitteilen einladen/, /eine Einsicht in ihren Worten aufnehmen/,
      /bei Wiederkehrendem erkunden, woher sie es kennt/, /nach Wunschbild oder Ausnahme fragen/, /Körperfrage nur bei Unbenennbarem, nie mit der Gefühlsfrage/],
    nichtHier: [/dann zum Bedürfnis dahinter oder zum Wunsch, nicht tiefer in Körper oder Bild/, /Zwiegespräch/, /beide/],
  }],
  ["en", EN, PEN, {
    kopf: "COMPASS (your next move with Anna)", blick: "(3) View: with herself · with Bernd · with us",
    adressat: "Whom your move", lagebild: "DEEPENING BY SITUATION", paarKopf: "COMPASS (your next move between them)",
    regeln: [/give hold \(DISTRESS & CRISIS\)/, /if she stays with it, honour it more fully instead of asking on/, /honour her experience and return to her/,
      /take up a named feeling or pain, narrow it down once at most \(what, how, where\), then lead on/ /* TN-2 */, /do not invite her to share again/, /take up an insight in her words/,
      /explore where she knows it from/, /wished-for picture or an exception/, /a body question only for the unnameable, never with the feeling question/],
    nichtHier: [/then towards the need behind it or the wish, not deeper into body or image/, /dialogue between them/, /\bboth\b/],
  }],
];

for (const [sprache, B, P, T] of faelle) {
  const solo = P.reflexionsPrompt("Anna", "Bernd");
  const i = solo.indexOf(T.kopf), kompass = solo.slice(i, solo.indexOf("\n", i));

  describe(`LK-12 · Einzel-Kompass (${sprache})`, () => {
    it("steht im Reflexionsgespräch, mit Kurzfassung der bedeutsamen Momente statt des Lagebilds", () => {
      expect(i).toBeGreaterThan(0);
      expect(solo).toContain(B.bedeutsameMomenteKern.slice(0, 80));
      expect(solo).not.toContain(T.lagebild);
      expect(solo).not.toContain(T.paarKopf);
    });
    it("setzt die raumunabhängigen LK-11-Teile wortgleich ein", () => {
      for (const t of [B.kompassLesung, B.kompassIchSicht, B.kompassFehlbilder]) expect(kompass).toContain(t);
    });
    it("liest den Blick statt des Adressaten", () => {
      expect(kompass).toContain(T.blick);
      expect(kompass).not.toContain(T.adressat);
    });
    it("trägt die gemessenen Regeln der Vertiefung nach Lage weiter", () => {
      for (const r of T.regeln) expect(kompass).toMatch(r);
    });
    it("übernimmt keine Paar-Gesten und nicht LK-8 F6 (nach klarem Gefühl eher zum Wunsch)", () => {
      const eigen = kompass.replace(B.kompassLesung, "").replace(B.kompassIchSicht, "").replace(B.kompassFehlbilder, "");
      for (const r of T.nichtHier) expect(eigen).not.toMatch(r);
    });
    it("die übrigen Räume bleiben: Auftragsklärung und Auflösung mit Lagebild, Qualitätszeit mit Paar-Kompass", () => {
      for (const p of [P.klaerungsPrompt("Anna", "Bernd"), P.aufloesungsPrompt("Anna", "Bernd")]) {
        expect(p).toContain(T.lagebild); expect(p).not.toContain(T.kopf.slice(0, 20) + "nächster Zug mit");
      }
      expect(P.momentPrompt("Anna", "Bernd")).toContain(T.paarKopf);
    });
  });
}

describe("LK-12 · Parität", () => {
  it("beide Korpora kennen kompassEinzel", () => {
    expect(typeof DE.kompassEinzel).toBe("function");   // mit Argumenten name, partner
    expect(typeof EN.kompassEinzel).toBe("function");
  });
});
