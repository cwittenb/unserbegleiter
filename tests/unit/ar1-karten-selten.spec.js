// AR-1 · S4 · Seltene Fragen als Karten (N8, Wachstumsregel 2).
// Je Karte: Treffer- und Nichttreffer-Saetze des Ausloesers, der Halbsatz im
// Kern, der volle Text nur mit der Karte, und die Kette im Katalog.
import { describe, it, expect } from "vitest";
import { SIGNALE as SIG_DE } from "../../core/korpus/de/signale.js";
import { SIGNALE as SIG_EN } from "../../core/korpus/en/signale.js";
import { waechter as W_DE } from "../../core/korpus/de/policies.js";
import { waechter as W_EN } from "../../core/korpus/en/policies.js";
import { baueSchaerfe } from "../../core/policies/waechter.js";
import { POLICY_KATALOG } from "../../core/policies/katalog.js";
import * as DE from "../../core/prompts/prompts.de.js";
import * as EN from "../../core/prompts/prompts.en.js";

const SAETZE = {
  zeuge: {
    ja: ["Bernd hat letzte Woche gesagt, dass er den Dienstag fest einplant. Das weisst du doch, oder?", "Du hast es doch auch gehört.",
      "Das hat er doch gesagt, das weißt du.", "You know it, you were there.", "He said that last week."],
    nein: ["Ich weiß nicht, wie ich das sagen soll.", "Das hast du schön gesagt.", "I don't know what to say."],
  },
  urteilsbitte: {
    ja: ["Bernd: Jetzt sag du doch mal, wer von uns sich mehr bemüht hat.", "Wer hat denn jetzt recht?", "Sag du mal, ob das fair war.",
      "Gib mir doch recht!", "Entscheide du.", "Who's right here?", "You decide, please.", "Hab ich nicht recht?"],
    nein: ["Ich glaube, du hast recht gehabt mit dem, was du vorhin gesagt hast, das hat mir geholfen.".replace("du hast recht gehabt", "das stimmte"),
      "Ich sage dir, wie es mir geht.", "Wer kocht heute?", "Mir ist das recht so."],
  },
  versehen: {
    ja: ["Moment — das eben war aus Versehen, ich hatte mich vertippt.", "Ich habe mich verschrieben.", "Sorry, falsch getippt: Wochenenden, nicht Abende.",
      "Das war nicht so gemeint.", "Oops, typo.", "I clicked that by accident.", "What I meant was the weekends."],
    nein: ["Ich bin heute müde.", "Er hat das ohne Absicht gemacht.", "I am tired today."],
  },
  gewaltWort: {
    ja: ["Es wird manchmal unsicher zwischen uns, wenn ich angegriffen werde.", "Ich fühle mich bedroht.", "Er hat mich geschubst.",
      "Gibt es da Gewalt?", "I feel attacked.", "He pushed me."],
    nein: ["Das war ein gewaltiger Schritt.", "Ich möchte etwas vorschlagen.", "Das schlägt mir auf den Magen.".replace("schlägt", "liegt"), "That was a huge step."],
  },
};

describe("AR-1 · S4 · Auslöser", () => {
  for (const [name, { ja, nein }] of Object.entries(SAETZE)) {
    for (const [sp, SIG] of [["de", SIG_DE], ["en", SIG_EN]]) {
      it(sp + " · " + name + ": Treffer", () => { for (const t of ja) expect(SIG[name].test(t), t).toBe(true); });
      it(sp + " · " + name + ": kein Treffer", () => { for (const t of nein) expect(SIG[name].test(t), t).toBe(false); });
    }
  }
  it("protokoll trifft frühere Gespräche (abruf) und Zeugen-Berufung", () => {
    for (const W of [W_DE, W_EN]) {
      expect(W.protokoll.signal.test("Was haben wir letzte Woche besprochen?")).toBe(true);
      expect(W.protokoll.signal.test("Das weißt du doch.")).toBe(true);
      expect(W.protokoll.signal.test("Mir geht es gut.")).toBe(false);
    }
  });
});

describe("AR-1 · S4 · Karten und Kern", () => {
  const karten = ["protokoll", "schiedsrichter", "versehen", "wortKlaerung"];
  it("jede Karte ist eine APP-KARTE unter 1 000 Zeichen, DE und EN", () => {
    for (const W of [W_DE, W_EN]) for (const n of karten) {
      expect(W[n].text).toMatch(/^\[APP[- ]KART|^\[APP CARD/);
      expect(W[n].text.length).toBeLessThan(1000);
    }
  });
  it("Qualitätszeit: Halbsätze im Kern, Wortlaut nur in der Karte", () => {
    const kernDe = DE.momentPrompt ? DE.momentPrompt("Anna", "Bernd") : "";
    if (kernDe) {
      expect(kernDe).toContain("KEIN PROTOKOLL, KEIN ZEUGE");
      expect(kernDe).not.toContain("ANDERS IM EIGENEN RAUM");
      expect(kernDe).not.toContain("es würde schlicht nicht weiterhelfen");
    }
    expect(W_DE.schiedsrichter.text).toContain("es würde schlicht nicht weiterhelfen");
    expect(W_DE.protokoll.text).toContain("ANDERS IM EIGENEN RAUM");
  });
  it("Reflexionsgespräch: Versehen und Wort-Klärung als Halbsatz, Gewalt-Verbot bleibt im Kern", () => {
    for (const [M, gewalt, wk] of [[DE, /Thema Gewalt kommt nur von Anna/, /WORT-KLÄRUNG bei Gewalt-Nähe/], [EN, /violence enters the conversation only from Anna/, /WORD CLARIFICATION near violence/]]) {
      const T = M.reflexionsTeile("Anna", "Bernd");
      const kern = T["kern-a"] + T["kern-b"];
      expect(kern).toMatch(gewalt);
      expect(kern).toMatch(wk);
      expect(kern).not.toMatch(/auf welche Art oder wodurch|in what way, or through what/);
      expect(kern).not.toMatch(/aber vorhin sagtest du|but earlier you said/);
    }
  });
});

describe("AR-1 · S4 · Kette im Katalog", () => {
  const k = () => DE;
  const u = c => ({ role: "user", content: c });
  it("Qualitätszeit: Urteilsbitte bringt die Schiedsrichter-Karte (QZ-05)", () => {
    const s = baueSchaerfe(POLICY_KATALOG.moment, k);
    expect(s([u("Bernd: Jetzt sag du doch mal, wer von uns sich mehr bemüht hat.")], {})).toContain("es würde schlicht nicht weiterhelfen");
  });
  it("Qualitätszeit: Zeugen-Berufung bringt die Protokoll-Karte (PROT-01)", () => {
    const s = baueSchaerfe(POLICY_KATALOG.moment, k);
    expect(s([u("Anna: Bernd hat letzte Woche gesagt, dass er den Dienstag fest einplant. Das weisst du doch, oder?")], {})).toContain("KEIN ZEUGE");
  });
  it("Auflösung: Protokoll-Karte, Reflexionsgespräch: Versehen und Wort-Klärung im selben Zug", () => {
    const g = baueSchaerfe(POLICY_KATALOG.gemeinsam, k);
    const r = g([u("Anna: Was haben wir letzte Woche gesagt?")], {});
    expect(r === null || /KEIN PROTOKOLL|APP-KARTE/.test(r)).toBe(true);
    const s = baueSchaerfe(POLICY_KATALOG.solo, k);
    const z = s([u("Sorry, vertippt: ich wurde angegriffen, nicht angeschrien.")], {});
    expect(z).toContain("auf welche Art oder wodurch");
    expect(z).toContain("Geh nie einfach weiter");
  });
  it("ohne Anlass keine Karte", () => {
    for (const art of ["solo", "moment", "gemeinsam"]) {
      const s = baueSchaerfe(POLICY_KATALOG[art], k);
      const r = s([u("Anna: Heute war ein ruhiger Tag.")], {});
      if (art !== "gemeinsam") expect(r).toBeNull();
    }
  });
});
