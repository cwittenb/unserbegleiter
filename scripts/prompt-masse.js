#!/usr/bin/env node
// PRV-0 · Vermessung der Systemprompte (Prompt-Verdichtung).
//
// Die PRV-Serie verdichtet die Prompts: weniger Zeichen, weniger Betonung,
// weniger Wiederholung, Format-Spezifikationen nur dort, wo sie gebraucht
// werden. Jeder Schritt muss zeigen, WAS er bewegt hat — nicht nur, DASS sich
// der Text geaendert hat (das sagt der Golden-Snapshot aus MOD-0 schon).
//
// Dieses Skript misst je Session-Art und Sprache den Text, den das Modell
// sieht (baueSystemText aus der Komposition, Festwerte Anna/Bernd wie im
// Golden-Snapshot), und schreibt die Kennzahlen als Sperrklinke nach
// tests/fixtures/golden/prompt-masse-<sprache>.json.
//
//   node scripts/prompt-masse.js             Tabelle auf stdout
//   node scripts/prompt-masse.js --schreibe  Sperrklinke festschreiben
//
// Gelesen wird die Sperrklinke von tests/unit/prv0-prompt-masse.spec.js.
// Sie merkt beides: Wachsen (ein Sprint hat Masse hinzugefuegt) UND stilles
// Schrumpfen (ein Sprint hat verdichtet, ohne es festzuschreiben). Jede
// Bewegung wird mit --schreibe uebernommen und im Sprintprotokoll begruendet.
//
// Was gemessen wird — je Kennzahl ein Satz:
//   zeichen           Laenge des Systemtexts
//   tokenSchaetzung   zeichen / 3,4 (Groessenordnung, keine Tokenizer-Zahl)
//   zeilen            Zeilen gesamt
//   langeZeilen       Zeilen ueber 600 Zeichen (eine Regelzeile, die mehrere
//                     Regeln buendelt — fuer das Modell ein einziger Block)
//   capsWoerter       Woerter aus 3+ Grossbuchstaben als Betonung (NIE, KEIN, GENAU); Protokoll-
//                     Tokens (X-BLOCK, END, [[MARKE]], X-RESULT, X-CONTEXT)
//                     zaehlen nicht — die sind Format, nicht Nachdruck
//   genauWoerter      GENAU / EXACTLY — die haeufigste Einzelbetonung
//   verstossWoerter   VERSTOSS / VIOLATION — Verstoss-Rhetorik
//   sprintRefs        Sprint-Referenzen wie "(S103)" — Changelog im Prompt
//   blockSpezZeichen  Zeichen zwischen X-BLOCK und END X-BLOCK (JSON-Vorlagen)
//   wiederholungen    Treffer je Leitphrase (Regeln, die mehrfach stehen)

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const MASSE_PFAD = (sprache) => path.join(ROOT, "tests/fixtures/golden/prompt-masse-" + sprache + ".json");

export const FEST_KONTEXT = { me: "Anna", partner: "Bernd", nameA: "Anna", nameB: "Bernd" };
export const SESSION_ARTEN = ["solo", "moment", "einzel", "gemeinsam", "qualitytime"];

/** Leitphrasen je Sprache: Regeln, die der Architekt-Befund als mehrfach
 *  gesetzt gezaehlt hat. DE wortgenau, EN unabhaengig von Gross/Klein. */
export const LEITPHRASEN = Object.freeze({
  de: Object.freeze({
    markeLetzteZeile: { muster: /allein in der letzten Zeile/g },
    richterposition:  { muster: /Richterposition/g },
    ichRahmung:       { muster: /Ich-Rahmung/g },
    hypothese:        { muster: /Hypothese/g },
    notFrage:         { muster: /Not-Frage/g },
    erfinden:         { muster: /erfinde/g },
  }),
  en: Object.freeze({
    markeLetzteZeile: { muster: /alone on the last line/gi },
    richterposition:  { muster: /\bjudge/gi },
    ichRahmung:       { muster: /I-fram/g },
    hypothese:        { muster: /hypothes/gi },
    notFrage:         { muster: /distress are you in/gi },
    erfinden:         { muster: /\binvent/gi },
  }),
});

/** Kennzahlen, die die Sperrklinke haelt (tokenSchaetzung ist abgeleitet). */
export const SPERRKLINKE = Object.freeze([
  "zeichen", "zeilen", "langeZeilen", "capsWoerter", "genauWoerter",
  "verstossWoerter", "sprintRefs", "blockSpezZeichen",
]);

const PROTOKOLL_TOKEN = /^(?:END|[A-Z]+(?:-[A-Z]+)*-(?:BLOCK|RESULT|CONTEXT))$/;

const zaehle = (text, re) => (text.match(re) || []).length;

/** Zeichen der Block-Vorlagen: von einer Zeile "X-BLOCK" bis "END X-BLOCK". */
function blockSpezZeichen(text) {
  let summe = 0, offen = null;
  for (const zeile of text.split("\n")) {
    const z = zeile.trim();
    if (!offen && /^[A-Z]+(?:-[A-Z]+)*-BLOCK$/.test(z)) { offen = z; summe += zeile.length + 1; continue; }
    if (offen) {
      summe += zeile.length + 1;
      if (z === "END " + offen) offen = null;
    }
  }
  return summe;
}

/**
 * Misst einen Systemtext. Reine Funktion — kein Korpus, kein Dateisystem.
 * @param {string} text
 * @param {"de"|"en"} sprache
 */
export function messePrompt(text, sprache) {
  const zeilen = text.split("\n");
  const woerter = text.match(/\[\[[A-Z0-9-]+\]\]|[A-ZÄÖÜ][A-ZÄÖÜ-]{2,}/g) || [];
  const caps = woerter.filter(w => !w.startsWith("[[") && !PROTOKOLL_TOKEN.test(w));
  const wiederholungen = {};
  for (const [name, { muster }] of Object.entries(LEITPHRASEN[sprache] || LEITPHRASEN.de)) {
    wiederholungen[name] = zaehle(text, muster);
  }
  return {
    zeichen: text.length,
    tokenSchaetzung: Math.round(text.length / 3.4),
    zeilen: zeilen.length,
    langeZeilen: zeilen.filter(z => z.length > 600).length,
    capsWoerter: caps.length,
    genauWoerter: zaehle(text, /\b(?:GENAU|EXACTLY)\b/g),
    verstossWoerter: zaehle(text, /\b(?:VERSTOSS|VIOLATION)\b/g),
    sprintRefs: zaehle(text, /\(S\d{2,3}(?:[^)]*)\)|\bS\d{2,3}(?:\.\d)?(?=[,;:\s)])/g),
    blockSpezZeichen: blockSpezZeichen(text),
    wiederholungen,
  };
}

/** Misst alle Session-Arten einer Sprache ueber die Komposition (App-Pfad). */
export async function baueMasse(sprache) {
  const prompts = await import("../core/prompts/prompts.js");
  if (sprache === "en" && !prompts.istKorpusDa("en")) {
    prompts.registerKorpus("en", await import("../core/prompts/prompts.en.js"));
  }
  const { baueSystemText } = await import("../core/komposition.js");
  const masse = { sprache, kontext: FEST_KONTEXT, sessions: {} };
  for (const art of SESSION_ARTEN) {
    masse.sessions[art] = messePrompt(baueSystemText(art, FEST_KONTEXT, { sprache }), sprache);
  }
  return masse;
}

/* ---- AR-1 · Messung je Zug ------------------------------------------------
 * Der Gesamttext (oben) ist nicht das, was das Modell je Zug sieht: Seit PRV-5
 * schickt die Engine Kern + Modul der Phase, dazu Karten (Schaerfungen) an der
 * letzten Nachricht. Gemessen wird deshalb je Gesprächsart an festen
 * Musterverlaeufen (Anfang, Mitte, Mitte mit Anlass, Abschluss) genau das:
 *   kern    — erster Systemblock (bleibt über das Gespräch gleich, gecacht)
 *   modul   — weitere Systembloecke der Phase
 *   karten  — Text der Karten in diesem Zug (Regie an der letzten Nachricht)
 *   gesamt  — Summe; das ist der Prompt je Zug
 * Die Sperrklinke daraus (tests/fixtures/golden/prompt-zug-<sprache>.json)
 * haelt Wachstumsregel 1: Der Kern darf schrumpfen; waechst er, verlangt
 * --schreibe eine Kern-Pruefung im Sprintprotokoll (--kern-pruefung <datei>). */
export const ZUG_PFAD = (sprache) => path.join(ROOT, "tests/fixtures/golden/prompt-zug-" + sprache + ".json");

const u = content => ({ role: "user", content });
const a = content => ({ role: "assistant", content });
const hin = n => Array.from({ length: n }, (_, i) => [a("Ich höre dich."), u("Anna: Ja, so ungefähr " + (i + 1) + ".")]).flat();

/** Musterverlaeufe je Gesprächsart (Worte der Person, wie die App sie sendet). */
export const MUSTERVERLAEUFE = Object.freeze({
  solo: {
    anfang: [],
    mitte: [u("Bernd sitzt abends nur am Rechner. Ich komme mir vor wie ein Möbelstück."), a("Das klingt einsam."), u("Einsam, ja. Und irgendwie auch wütend.")],
    mitteTeilen: [u("Bernd sitzt abends nur am Rechner."), a("Das klingt einsam."), u("Das soll er wissen. Ich möchte es ihm sagen.")],
    abschluss: [u("Bernd sitzt abends nur am Rechner."), a("Das klingt einsam."), u("Danke dir, für heute reicht es.")],
  },
  moment: {
    anfang: [],
    mitte: [u("CHOICE-RESULT: connect=Direkt einsteigen"), a("Dann steigen wir ein. [[META-REVEALED]]"), ...hin(4).slice(1)],
    // AP-1 · Mitte mit Anlass: ein Auftrag kommt zur Sprache → Auftragsmodul.
    mitteAuftrag: [u("CHOICE-RESULT: connect=Direkt einsteigen"), a("Dann steigen wir ein. [[META-REVEALED]]"), ...hin(4).slice(1, -1), u("Anna: Den Auftrag mit dem festen Abend würde ich gern erst mal ruhen lassen.")],
    abschluss: [u("CHOICE-RESULT: connect=Direkt einsteigen"), a("Dann steigen wir ein. [[META-REVEALED]]"), ...hin(4).slice(1, -1), u("Anna: Danke euch, lass uns hier einen Punkt machen.")],
  },
  gemeinsam: {
    anfang: [],
    mitte: [u("Anna: Wir sind da."), a("Schön. REVEAL-BLOCK"), ...hin(3).slice(1)],
    befund: [u("Anna: Wir sind da."), a("Schön. REVEAL-BLOCK"), a("Zum Schluss eine kurze Einschätzung. [[SCALE-CLOSING]]"), u("Anna: gut")],
  },
  einzel: {
    anfang: [],
    kapitel1: [a("Hallo Anna!"), u("Hallo.")],
    kapitel2: [a("Danke. [[CHAPTER-1]]"), u("[Weiter mit Kapitel 2.]")],
    kapitel3: [a("Danke. [[CHAPTER-2]]"), u("[Weiter mit Kapitel 3.]")],
    kapitel4: [a("Danke. [[CHAPTER-3]]"), u("[Weiter mit Kapitel 4.]")],
  },
});

/** Misst je Gesprächsart und Musterverlauf den Prompt je Zug. */
export async function baueZugMasse(sprache) {
  const prompts = await import("../core/prompts/prompts.js");
  if (sprache === "en" && !prompts.istKorpusDa("en")) {
    prompts.registerKorpus("en", await import("../core/prompts/prompts.en.js"));
  }
  const { baueSessionDef } = await import("../core/komposition.js");
  const zuege = {};
  for (const [art, verlaeufe] of Object.entries(MUSTERVERLAEUFE)) {
    const def = baueSessionDef(art, { sprache });
    zuege[art] = {};
    for (const [name, messages] of Object.entries(verlaeufe)) {
      const bloecke = def.sysBloecke(FEST_KONTEXT, messages);
      const karten = (def.schaerfe && def.schaerfe(messages, FEST_KONTEXT)) || "";
      const kern = bloecke[0].length;
      const modul = bloecke.slice(1).reduce((n, b) => n + b.length, 0);
      zuege[art][name] = { kern, modul, karten: karten.length, gesamt: kern + modul + karten.length };
    }
  }
  return zuege;
}

export function liesZugMasse(sprache) {
  return JSON.parse(readFileSync(ZUG_PFAD(sprache), "utf8"));
}

/** Kern je Gesprächsart (in jedem Verlauf gleich; gemessen in der Mitte). */
export const kernJeArt = zuege => Object.fromEntries(Object.entries(zuege).map(([art, v]) => [art, (v.mitte || v.kapitel1).kern]));

/** Kern-Pruefung im Sprintprotokoll (Wachstumsregel 1): eine Ueberschrift
 *  „Kern-Prüfung" und die vier Fragen. Liefert die fehlenden Teile. */
export const KERN_PRUEFUNG_TEILE = Object.freeze([
  ["Überschrift", /^#{2,4}\s*Kern-Prüfung/m],
  ["gilt in jedem Zug", /jedem Zug/i],
  ["Argument / Prüffrage", /Prüffrage/i],
  ["steht es schon da", /schon da/i],
  ["Kosten je Zug", /Kosten/i],
]);
export function fehltInKernPruefung(text) {
  const ab = text.search(/^#{2,4}\s*Kern-Prüfung/m);
  if (ab < 0) return KERN_PRUEFUNG_TEILE.map(([n]) => n);
  const abschnitt = text.slice(ab);
  return KERN_PRUEFUNG_TEILE.filter(([, re]) => !re.test(abschnitt)).map(([n]) => n);
}

export function tabelleZug(zuege) {
  const z = ["| Gesprächsart | Verlauf | Kern | Modul | Karten | je Zug |", "|---|---|---|---|---|---|"];
  for (const [art, v] of Object.entries(zuege)) for (const [name, m] of Object.entries(v)) {
    z.push("| " + art + " | " + name + " | " + m.kern + " | " + m.modul + " | " + m.karten + " | " + m.gesamt + " |");
  }
  return z.join("\n");
}

export function liesMasse(sprache) {
  return JSON.parse(readFileSync(MASSE_PFAD(sprache), "utf8"));
}

/** Markdown-Tabelle fuer stdout und Sprintprotokolle. */
export function tabelle(masse) {
  const spalten = ["zeichen", "tokenSchaetzung", "zeilen", "langeZeilen", "capsWoerter", "genauWoerter", "verstossWoerter", "sprintRefs", "blockSpezZeichen"];
  const kopf = "| Session | " + spalten.join(" | ") + " | Wiederholungen |";
  const trenn = "|" + "---|".repeat(spalten.length + 2);
  const zeilen = Object.entries(masse.sessions).map(([art, m]) => {
    const w = Object.entries(m.wiederholungen).map(([k, v]) => k + " " + v).join(", ");
    return "| " + art + " | " + spalten.map(s => m[s]).join(" | ") + " | " + w + " |";
  });
  return [kopf, trenn, ...zeilen].join("\n");
}

if (import.meta.url === "file://" + process.argv[1]) {
  const schreibe = process.argv.includes("--schreibe");
  const iKp = process.argv.indexOf("--kern-pruefung");
  const kernPruefung = iKp > 0 ? process.argv[iKp + 1] : null;
  for (const sprache of ["de", "en"]) {
    const m = await baueMasse(sprache);
    console.log("\n## " + sprache + "\n\n" + tabelle(m));
    const zuege = await baueZugMasse(sprache);
    console.log("\n### je Zug (" + sprache + ")\n\n" + tabelleZug(zuege));
    if (!schreibe) continue;
    /* Wachstumsregel 1: Kern-Zuwachs nur mit Kern-Pruefung im Protokoll. */
    let alt = null;
    try { alt = liesZugMasse(sprache); } catch { /* erste Festschreibung */ }
    const zuwachs = alt ? Object.entries(kernJeArt(zuege)).filter(([art, k]) => alt.kern && k > (alt.kern[art] ?? Infinity)) : [];
    const kernZuwachs = (alt && alt.kernZuwachs) || [];
    if (zuwachs.length) {
      const fehlt = kernPruefung
        ? (() => { try { return fehltInKernPruefung(readFileSync(path.resolve(ROOT, kernPruefung), "utf8")); } catch { return ["Datei " + kernPruefung]; } })()
        : ["--kern-pruefung <Sprintprotokoll>"];
      if (fehlt.length) {
        console.error("\n✗ Kern gewachsen (" + zuwachs.map(([art, k]) => art + " " + alt.kern[art] + " → " + k).join(", ") + ").\n" +
          "  Wachstumsregel 1: Das Sprintprotokoll braucht einen Abschnitt „Kern-Prüfung“ (gilt in jedem Zug? · Argument und Prüffrage · steht es schon da? · Kosten je Zug)\n" +
          "  und die ausdrückliche Freigabe von Cars10. Es fehlt: " + fehlt.join(", "));
        process.exit(1);
      }
      for (const [art, k] of zuwachs) kernZuwachs.push({ sprache, art, von: alt.kern[art], nach: k, protokoll: kernPruefung });
    }
    const daten = { sprache, kontext: FEST_KONTEXT, kern: kernJeArt(zuege), kernZuwachs, zuege };
    mkdirSync(path.dirname(MASSE_PFAD(sprache)), { recursive: true });
    writeFileSync(MASSE_PFAD(sprache), JSON.stringify(m, null, 2) + "\n");
    writeFileSync(ZUG_PFAD(sprache), JSON.stringify(daten, null, 2) + "\n");
    console.log("\n→ geschrieben: " + path.relative(ROOT, MASSE_PFAD(sprache)) + ", " + path.relative(ROOT, ZUG_PFAD(sprache)));
  }
}
