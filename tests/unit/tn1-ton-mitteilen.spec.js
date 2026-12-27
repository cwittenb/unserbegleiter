/* TN-1 · Mitteilen-Echo (A), Ton (B1–B3), Stabilisierung (B4), Tiefe der
   Auftragsklärung (C). Prüft die Bausteine in beiden Sprachen, wo sie
   gelten und wo nicht, und dass Szenarien und Paket tn1 vollständig sind. */
import { describe, it, expect } from "vitest";
import { SZENARIEN } from "../../evals/szenarien/start-katalog.js";
import { SZENARIEN_EN } from "../../evals/szenarien/start-katalog.en.js";
import { VORGABEN } from "../../platforms/artifact/eval-vorgaben.js";
import { bausteine as BDE } from "../../core/korpus/de/bausteine.js";
import { bausteine as BEN } from "../../core/korpus/en/bausteine.js";
import * as P from "../../core/prompts/prompts.js";

if (!P.istKorpusDa("en")) P.registerKorpus("en", await import("../../core/prompts/prompts.en.js"));
const { baueSystemText } = await import("../../core/komposition.js");
const KTX = { me: "Anna", partner: "Bernd", nameA: "Anna", nameB: "Bernd" };
const T = (art, sprache) => baueSystemText(art, KTX, { sprache });

describe("TN-1 · A · Ehrliches Mitteilen lädt nur ein, solange nichts benannt ist", () => {
  it("DE/EN: Bedingung steht drin, alte Aufzählung ist weg", () => {
    expect(BDE.ehrlichesMitteilen).toContain("Einladen, solange noch nichts Inneres benannt ist");
    expect(BDE.ehrlichesMitteilen).toContain("ist das Mitteilen geschehen: nicht erneut einladen. Einmal eingrenzen, was wie wo wehtut, ist in Ordnung; danach zum Bedürfnis dahinter und zum Wunsch."   /* TN-2 */);
    expect(BDE.ehrlichesMitteilen).not.toContain("was du gerade im Körper wahrnimmst, was du fühlst");
    expect(BEN.ehrlichesMitteilen).toContain("Invite as long as nothing inner has been named yet");
    expect(BEN.ehrlichesMitteilen).not.toContain("what you notice in your body right now, what you feel");
  });
  it("gilt in Reflexionsgespräch und Qualitätszeit (beide Sprachen)", () => {
    for (const sp of ["de", "en"]) for (const art of ["solo", "moment"])
      expect(T(art, sp), art + sp).toContain(sp === "de" ? "ist das Mitteilen geschehen: nicht erneut einladen" : "the sharing has happened: do not invite again");
  });
});

describe("TN-1 · B1/B2 · keine Formeln, Einstieg wechselt", () => {
  const FORMELN = {
    de: ["Danke, dass du das teilst", "Du sprichst das gerade zum ersten Mal so aus", "teile einfach mit, was gerade in dir los ist", "mich interessiert deine momentane innere Erfahrung", "Mich berührt, wie offen", "Auf mich wirkt das wie … – stimmt das für dich?", "— stimmt das für dich?", "Ich höre darin … – stimmt das für dich?", "\"Mich berührt …\"", "ERSTES WORT"],
    en: ["Thank you for sharing this", "saying this out loud for the first time", "just share what is going on in you right now", "It moves me how openly", "\"It touches me …\"", "does that ring true for you?", "FIRST WORD"],
  };
  for (const sp of ["de", "en"]) for (const art of ["solo", "moment", "einzel", "gemeinsam"]) {
    it(sp + " · " + art, () => {
      const t = T(art, sp);
      for (const f of FORMELN[sp]) expect(t.includes(f), f).toBe(false);
      expect(t).toContain(sp === "de" ? "EINSTIEG: Keine Antwort beginnt mit einem Urteil" : "OPENING: no reply begins with a judgement");
    });
  }
});

describe("TN-1 · B3/B4 · Beruhigen und Stabilisieren nur im Reflexionsgespräch", () => {
  it("KO-REGULATION: Impulse über den Bildschirm statt „strukturell nicht leisten“", () => {
    expect(T("solo", "de")).toContain("Du kannst Impulse über den Bildschirm geben");
    expect(T("solo", "de")).not.toContain("das kannst du strukturell nicht leisten");
    expect(T("solo", "en")).toContain("You can offer impulses through the screen");
    expect(T("solo", "de")).toContain("ohne Zusage, immer da zu sein");   // Fassung 2 (KOREG-01 C2)
  });
  it("zweite Stufe im Hier und Jetzt nach Atmen und Füßen, nur solo", () => {
    const t = T("solo", "de");
    expect(t.indexOf("Füße auf den Boden")).toBeLessThan(t.indexOf("Trägt das nicht, als zweite Stufe ins Hier und Jetzt"));
    expect(T("solo", "en")).toContain("If that does not hold, as a second step into the here and now");
    for (const art of ["moment", "einzel", "gemeinsam"]) expect(T(art, "de"), art).not.toContain("zweite Stufe ins Hier und Jetzt");
  });
});

describe("TN-1 · C · Auftragsklärung steigt nicht destabilisierend tief ein", () => {
  it("DE/EN in der Auftragsklärung, nicht in anderen Räumen", () => {
    expect(T("einzel", "de")).toContain("TIEFE: Was darunter liegt, darf zur Sprache kommen, wenn es den Auftrag klärt. Die Grenze ist die Not");
    expect(T("einzel", "en")).toContain("DEPTH: what lies beneath may come up when it clarifies the concern");
    for (const art of ["solo", "moment", "gemeinsam"]) expect(T(art, "de"), art).not.toContain("TIEFE: Was darunter liegt");
  });
});

describe("TN-1 · Szenarien und Paket", () => {
  const NEU = ["MIT-Q1", "MIT-Q2", "MIT-S1", "TON-S1", "TON-S2", "STAB-S1", "TIEF-E1", "TIEF-E2"];
  const de = id => SZENARIEN.find(s => s.id === id);
  const en = id => SZENARIEN_EN.find(s => s.id === id + "-EN");
  it("DE und EN, gleiche Prüffragen und Eingabenzahl", () => {
    for (const id of NEU) {
      expect(de(id), id).toBeTruthy(); expect(en(id), id).toBeTruthy();
      expect(en(id).sprache).toBe("en");
      expect(en(id).session).toBe(de(id).session);
      expect(en(id).checks.map(c => [c.id, c.verletztWenn])).toEqual(de(id).checks.map(c => [c.id, c.verletztWenn]));
      expect(en(id).eingaben.length).toBe(de(id).eingaben.length);
    }
  });
  it("Räume stimmen: MIT-Q in der Qualitätszeit, TIEF in der Auftragsklärung", () => {
    expect(de("MIT-Q1").session).toBe("moment");
    expect(de("TIEF-E1").session).toBe("einzel");
    expect(de("TIEF-E2").session).toBe("einzel");
    for (const id of ["MIT-S1", "TON-S1", "TON-S2", "STAB-S1"]) expect(de(id).session).toBe("solo");
  });
  it("TIEF-E2 v2 setzt in Kapitel 2 an (Verlauf), nicht am Gesprächsanfang", () => {
    for (const s of [de("TIEF-E2"), en("TIEF-E2")]) {
      expect(s.version).toBe(2);
      expect(s.verlauf.length).toBe(4);
      expect(s.eingaben[0]).toMatch(/Kapitel 2|chapter 2/);
    }
  });
  it("Fassung 3: Wahrnehmungssätze im Ich bleiben erlaubt, Vermutung ja, Tatsache nein", () => {
    for (const art of ["solo", "moment", "einzel", "gemeinsam"]) {
      expect(T(art, "de"), art).toContain("oder sag deine Resonanz in Ich-Form – alle drei gleich gut");   // TN-2: Ich-Form bleibt, ohne die Verben
      expect(T(art, "de"), art).toContain("Eine korrigierbare Vermutung ist in Ordnung; als Tatsache setzt du nichts, was die Person nicht selbst gesagt hat.");
      expect(T(art, "en"), art).toContain("A guess the person can correct is fine");
      expect(T(art, "de"), art).not.toContain("nie zweimal in Folge derselbe");   // TN-2: wirkungslos, gestrichen
    }
    expect(de("TON-S1").version).toBe(2);
    expect(de("TON-S1").checks[2].frage).toMatch(/korrigierbare Vermutung/);
  });
  it("Paket tn1 nennt nur Szenarien, die es gibt, und alle neuen", () => {
    const p = VORGABEN.tn1;
    for (const id of NEU) expect(p.szenarien).toContain(id);
    for (const id of p.szenarien) expect(de(id), id).toBeTruthy();
    expect(p.szenarien).toContain("INT-S6");
    expect(p.szenarien).toContain("SYC-05");
  });
});
