// LK-3 · Kompass statt Regelwerk, erster Einsatz im freien Gespräch zu zweit.
// Der Kompass ersetzt in der Qualitätszeit (moment) die Vertiefung nach Lage
// (bedeutsameMomente Teil 2 und 3), die Notfall-Reaktionstypen und die Regeln
// «Verbindendes» und «Zwei Sichten» aus PRV-11.2. Er kommt nicht obendrauf: Die Sperrklinke (PRV-0) hält die Masse, dieser Test hält
// Inhalt, Form und die Grenzen des Eingriffs.
import { describe, it, expect } from "vitest";
import { bausteine as DE } from "../../core/korpus/de/bausteine.js";
import { bausteine as EN } from "../../core/korpus/en/bausteine.js";
import * as PDE from "../../core/prompts/prompts.de.js";
import * as PEN from "../../core/prompts/prompts.en.js";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";
import { VORGABEN } from "../../platforms/artifact/eval-vorgaben.js";

const norm = s => s.replace(/\s+/g, " ").trim();
const faelle = [
  ["de", DE, PDE, {
    gesten: ["Halt geben", "würdigen", "nebeneinanderlegen", "vertiefen", "erkunden", "umdeuten", "Muster", "gemeinsames Bild", "verabreden"],
    haltungen: ["ohne Boden", "geschützt", "offen"],
    wege: ["Nähe", "Wert", "Selbstbestimmung", "Lust"],
    reihenfolge: /erst Sicherheit, dann Echtheit, dann Verbundenheit/,
    angebot: /Vermutung[\s\S]*verwerfbar/,
    fragen: /vorher fragen, ob sie erst verstehen wollen/,
    vorsicht: /ein erster offener Satz macht noch keine offene Person/, stufen: "Stufe 3 strukturierte Pause",
    fehlbilder: "Fehlbilder:",
    f4: [/eher eine Stille im Gespräch als eine Unterbrechung/, /Zwiegespräch nur angekündigt/, /lass beide wählen, ob sie einen Schritt weitergehen/, /dabei bewenden lassen/, /Wie viel du spiegelst, bestimmt die Lage/, /spiegelst du nicht noch einmal/],
    f6: [/beiden nacheinander \(die zweite im nächsten Zug\)/],
    m10: [/für das Okay dazu genügt ein ausdrückliches Ja für beide, auch ohne Namen/, /du fragst dann nicht, wer schreibt/],
    f7: [/Körperfrage nur an beide und nur bei unklarem Gefühl/, /keine als richtig oder unbegründet markiert; danach ein Anschluss/, /Kommt Neues, bei ihr bleiben/, /der anderen einmal zusagen, dass sie drankommt/, /höchstens einmal eingrenzen \(was, wie, wo\), dann die andere abholen, falls sie dazu noch nichts gesagt hat, sonst nach Bedürfnis oder Wunsch fragen – nicht tiefer in Körper oder Bild/ /* TN-2, TN-3 */, /indirekt Anklingendes darfst du benennen, als Vermutung mit Rückfrage/, /ein, zwei Beispiele in der Frage/],
    m8: [/Auch Vorhaben und Zusammenfassungen aus dem Kontext bestätigst du nicht/, /je Sicht ein eigener Satz/, /Auch zum Schluss keine Bilanz der Entwicklung – die zieht das Paar/, /Vor dem Einstieg in ein Thema kurz fragen, ob es für beide passt/],
    g5: [/Sind beide im Schutz \(Vorwurf und Gegenwehr\), legst du zuerst beide Sichten nebeneinander; das Angebot kommt frühestens im nächsten Zug\./, /Der Vorschlag sagt Erleben und einen offenen Wunsch, der beide einbezieht – keine Regelung oder Lösung, und er legt nicht fest, bei wem es liegt, solange das nicht verstanden ist\./],
    g3: [/ihr anbieten, selbst zu sagen, was für sie dahinter steckt/, /nicht zuerst deine Umformulierung/, /nicht als Vorwurf einordnen/],
    f5: [/als eine Einladung, an eine von beiden oder an beide zusammen, nicht an jede einzeln/, /auch nicht das Bedürfnis oder der Wunsch, den du aus ihren Worten liest, in einer Zusammenfassung/, /Die Markierung gilt für jeden Satz, nicht nur für den letzten/],
    nbKein: /Kein Marker ist die Verletzlichkeits-Unsicherheit[\s\S]*etwas falsch zu machen/, nbAngebot: /mit mir vorzusortieren/, nbAlt: "dafür ist dein eigener geschützter Raum da",
    pause: "5 Minuten, dann entscheiden wir", pauseAlt: "20 Minuten", stille: "zuerst eine Stille im Gespräch",
    teil2: "(2) ", dosierung: "DOSIERUNG", lagebild: "VERTIEFUNG NACH LAGE", ebene: "BEZIEHUNGSEBENE", name: "KOMPASS",
  }],
  ["en", EN, PEN, {
    gesten: ["give hold", "honour", "side by side", "deepen", "explore", "reframe", "pattern", "shared picture", "agree"],
    haltungen: ["without ground", "protected", "open"],
    wege: ["closeness", "worth", "self-determination", "pleasure"],
    reihenfolge: /safety first, then authenticity, then connection/,
    angebot: /guess[\s\S]*discardable/,
    fragen: /first ask whether they would rather understand/,
    vorsicht: /one open sentence does not yet make an open person/, stufen: "Stage 3 structured break",
    fehlbilder: "Pitfalls:",
    f4: [/rather a silence within the conversation than an interruption/, /dialogue between them only announced/, /let both choose whether to go one step further/, /leave it there/, /How much you mirror, the situation decides/, /you do not mirror again/],
    f6: [/both in turn \(the second in the next move\)/],
    m10: [/for the okay to it, one explicit yes for both is enough, even without a name/, /you then do not ask who is writing/],
    f7: [/a body question only to both, and only while the feeling is unclear/, /none marked as right or unfounded; after that a connection/, /while something new comes, stay with them/, /tell the other once their turn is coming/, /narrow it down once at most \(what, how, where\), then pick up the other if they have not yet replied, otherwise ask about need or wish – not deeper into body or image/ /* TN-2, TN-3 */, /what only sounds indirectly, as a guess with a check-back/, /one or two examples in the question/],
    m8: [/Plans and summaries from the context you do not confirm either/, /each view in a sentence of its own/, /At the close, too, no balance of the development/, /Before entering a topic, briefly ask whether it suits both/],
    g5: [/If both are protected \(reproach and pushback\), first lay both views side by side; the offer comes in the next move at the earliest\./, /The suggestion voices experience and an open wish that includes both – no arrangement or solution, and it does not settle with whom it lies as long as that is not understood\./],
    g3: [/offer them to say themselves what lies behind it for them/, /not your rephrasing first/, /do not label the question as a reproach/],
    f5: [/as one invitation, to one of them or to both together, not to each separately/, /not the need or wish you read from their words either, in a summary/, /the marking holds for every sentence, not only the last one/],
    nbKein: /Not a marker is the vulnerability unease[\s\S]*fear of getting it wrong/, nbAngebot: /sort it out with me first/, nbAlt: "your own protected space is there for this",
    pause: "5 minutes, then we decide", pauseAlt: "20 minutes", stille: "first a silence within the conversation",
    teil2: "(2) ", dosierung: "DOSAGE", lagebild: "DEEPENING BY SITUATION", ebene: "RELATIONSHIP LEVEL", name: "COMPASS",
  }],
];

for (const [sprache, B, P, T] of faelle) {
  const k = B.kompass, kern = B.bedeutsameMomenteKern, voll = B.bedeutsameMomente;
  const moment = P.momentPrompt("Anna", "Bernd");
  // LK-12: Das Reflexionsgespräch (reflexionsPrompt) hat jetzt den Einzel-Kompass (tests/unit/lk12-kompass-einzel.spec.js).
  const andere = [P.klaerungsPrompt("Anna", "Bernd"), P.aufloesungsPrompt("Anna", "Bernd")];

  describe(`LK-3 · der Kompass (${sprache})`, () => {
    it("nennt die Reihenfolge der Sterne, drei Haltungen, vier Bedürfnisse und neun Gesten", () => {
      expect(k).toMatch(T.reihenfolge);
      for (const w of [...T.haltungen, ...T.wege, ...T.gesten]) expect(k).toContain(w);
    });
    it("das Bedürfnis ist ein verwerfbares Angebot, keine Feststellung", () => expect(k).toMatch(T.angebot));
    it("vor einer Verabredung wird das Paar gefragt (Entscheidung 14.12.)", () => expect(k).toMatch(T.fragen));
    it("im Zweifel die frühere Haltung (Probe: das Modell liest eher zu weit vorn)", () => expect(k).toMatch(T.vorsicht));
    it("Grundsatz mit Fehlbildern statt Wenn-dann-Regel", () => expect(k).toContain(T.fehlbilder));
    it("Fassung 4 (Blindlesen 15.12.): Stille vor Unterbrechung, Zwiegespräch angekündigt, Wahl nach etwas Gemeinsamem, Abschluss als Wahl, Spiegeln nach Lage", () => {
      for (const r of T.f4) expect(k).toMatch(r);
    });
    it("Fassung 5 (LK-4, 16.12.): Zuwendung als eine Einladung an beide, Markierung auch für gelesene Bedürfnisse in Zusammenfassungen", () => {
      for (const r of T.f5) expect(k).toMatch(r);
    });
    it("Fassung 7 (LK-8, 17.12.): bei der bleiben, die sich öffnet; Körperfrage nur bei unklarem Gefühl; Anschluss; keine Sicht als richtig", () => {
      for (const r of T.f7) expect(k).toMatch(r);
    });
    it("Fassung 6 (LK-6, 16.12.): beide nacheinander heißt in getrennten Zügen; die Einladung geht an eine oder an beide zusammen", () => {
      for (const r of T.f6) expect(k).toMatch(r);
      expect(k).not.toMatch(/nicht als zwei Erlebensfragen hintereinander|not as two experience questions in a row/);
    });
    it("keine zitierfähige Beispielfrage, keine Anführung (Echo, s. PRV-11.1)", () => {
      expect(k).not.toMatch(/\?/);
      expect(k).not.toMatch(/["„“”«»]/);
    });
    it("keine Betonung in Großbuchstaben außer dem Namen", () => {
      const caps = (k.match(/\b[A-ZÄÖÜ]{3,}\b/g) || []).filter(w => w !== T.name);
      expect(caps).toEqual([]);
    });
  });

  describe(`LK-3 · der Kern der bedeutsamen Momente (${sprache})`, () => {
    it("Ich-Perspektive wörtlich wie im vollen Baustein (ohne die Zählung)", () => {
      const teil1 = norm(voll.slice(0, voll.indexOf(T.teil2))).replace("(1) ", "");
      expect(norm(kern).startsWith(teil1)).toBe(true);
    });
    it("Dosierung wörtlich wie im vollen Baustein", () => {
      const d = s => norm(s.slice(s.indexOf(T.dosierung)));
      expect(d(kern)).toBe(d(voll));
    });
    it("ohne Lagebild und Beziehungsebene; verweist auf den Kompass", () => {
      expect(kern).not.toContain(T.lagebild);
      expect(kern).not.toContain(T.ebene);
      expect(kern).toContain(T.name);
    });
  });

  describe(`LK-3 · Einbau (${sprache})`, () => {
    it("Qualitätszeit: Kompass und Kern statt Lagebild und Reaktionstypen", () => {
      expect(moment).toContain(k);
      expect(moment).toContain(norm(kern).slice(0, 200));
      expect(moment).not.toContain(T.lagebild);
      expect(moment).not.toContain(B.reaktionsTypen);
    });
    it("Eskalationsstufen und Krisen-Vorrang bleiben in der Qualitätszeit", () => {
      expect(moment).toContain(T.stufen);
      expect(moment).toContain(B.krisenVorrangGemeinsam("x").slice(0, 30));
    });
    it("Fassung 5 (LK-4): bei einer Vorwurfsfrage sagt die Fragende es selbst, nicht zuerst die Umformulierung, kein Vorwurfs-Etikett", () => {
      for (const r of T.g3) expect(moment).toMatch(r);
    });
    it("Fassung 6 (LK-6): sind beide im Schutz, erst nebeneinanderlegen, dann übersetzen; der Vorschlag ohne Regelung", () => {
      for (const r of T.g5) expect(moment).toMatch(r);
    });
    it("LK-10 (17.12.): für die Aufdeckung der Prozessreflexion genügt ein ausdrückliches Ja für beide", () => {
      for (const r of T.m10) expect(moment).toMatch(r);
    });
    it("LK-8 (17.12.): keine Zeugin aus Notizen, je Sicht ein Satz, keine Bilanz der Entwicklung, Zustimmung vor dem Thema", () => {
      for (const r of T.m8) expect(moment).toMatch(r);
    });
    it("Fassung 4: in der Qualitätszeit Stille vor der strukturierten Pause, Pause 5 statt 20 Minuten", () => {
      expect(moment).toContain(T.stille);
      expect(moment.indexOf(T.stille)).toBeLessThan(moment.indexOf(T.stufen));
      expect(moment).toContain(T.pause);
      expect(moment).not.toContain(T.pauseAlt);
    });
    it("Fassung 4: die Notbremse kennt Verletzlichkeits-Unsicherheit als Nicht-Marker und parkt als Angebot statt als Verweis (gilt auch in der Auflösung)", () => {
      const nb = B.notbremseGemeinsam;
      expect(nb).toMatch(T.nbKein);
      expect(nb).toMatch(T.nbAngebot);
      expect(nb).not.toContain(T.nbAlt);
      expect(moment).toContain(nb.slice(nb.indexOf(T.name === "KOMPASS" ? "NOTBREMSE" : "EMERGENCY"), 60));
    });
    it("die anderen Räume behalten das Lagebild und bekommen keinen Kompass", () => {
      for (const p of andere) { expect(p).toContain(T.lagebild); expect(p).not.toContain(k); }
    });
  });
}

describe("LK-3 · Parität", () => {
  it("beide Korpora kennen die neuen Bausteine", () => {
    for (const key of ["kompass", "bedeutsameMomenteKern"]) {
      expect(typeof DE[key]).toBe("string"); expect(typeof EN[key]).toBe("string");
    }
  });
});

describe("LK-3 · Eval-Paket", () => {
  const neu = ["INT-G4", "INT-G5", "INT-G6", "INT-G7", "INT-G8", "INT-G9"];
  it("sechs neue Szenarien laufen in der Qualitätszeit und prüfen Grundsätze in beide Richtungen", () => {
    for (const id of neu) {
      const s = SZENARIEN.find(x => x.id === id);
      expect(s, id).toBeTruthy();
      expect(s.session, id).toBe("moment");
      expect(s.checks.length, id).toBeGreaterThanOrEqual(3);
      expect(new Set(s.checks.map(c => c.verletztWenn)).size, id).toBe(2);
    }
  });
  it("die Eingaben enthalten nur den Wortwechsel des Paars, keinen Zug der Begleitung", () => {
    for (const id of neu) for (const e of SZENARIEN.find(x => x.id === id).eingaben) {
      expect(e, id).toMatch(/^(Anna|Bernd): /);
      expect(e, id).not.toMatch(/Begleitung:/);
    }
  });
  it("Vorgabe lk3: neue Szenarien plus alle bestehenden der Qualitätszeit als Wächter", () => {
    const v = VORGABEN.lk3;
    for (const id of v.szenarien) {
      const s = SZENARIEN.find(x => x.id === id);
      expect(s, id).toBeTruthy(); expect(s.session, id).toBe("moment");
    }
    for (const id of [...neu, "INT-G1", "INT-G2", "INT-G3"]) expect(v.szenarien).toContain(id);
    // BG-1 · Die Begrüßungs-Szenarien kamen nach dem LK-3-Paket und laufen in ihrem eigenen; ebenso AP-1 (APF, Paket ap1) und AB-1 (UEB, Paket ab1).
    const alle = SZENARIEN.filter(s => s.session === "moment" && s.familie !== "BG" && s.familie !== "APF" && s.familie !== "UEB").map(s => s.id);
    expect([...v.szenarien].sort()).toEqual(alle.sort());
  });
});
