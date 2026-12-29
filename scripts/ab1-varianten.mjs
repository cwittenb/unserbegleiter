// AB-1 · Baut die Varianten der Abbau-Messung „Live-Übersetzung" (Qualitätszeit).
//
//   node scripts/ab1-varianten.mjs --variante V1|V2|V2b|V2c|V3 --ziel <Arbeitskopie>
//
// Aendert NUR die Arbeitskopie (git worktree), nie das eigene Verzeichnis: Die
// Varianten sind Messstaende, keine Lieferung. V0 ist der unveraenderte Stand.
//   V1  ohne: die Zeile „Live-Übersetzung" faellt ganz weg
//   V2  Kurzform: die Regel in wenigen Saetzen, ohne zitierte Beispiele
//       (Lehre TN-1: jedes zitierte Beispiel wird nachgesprochen)
//   V3  Karte: der volle Text kommt nur, wenn die Person einen Vorwurf macht
//       (VORWURF_MUSTER, Fenster drei Nachrichten wie bei den anderen Karten)

import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const EIGEN = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ANFANG = { de: "- Live-Übersetzung", en: "- Live translation" };

export const KURZFORM = {
  de: "- Live-Übersetzung: Bei einem Vorwurf oder Charakterurteil bleibst du zuerst bei der Person, die spricht, und bietest ihr an, es so zu formulieren, dass es ankommen kann. Erst auf ihr Ja folgt dein Vorschlag, mit Rückfrage, ob er stimmt: ihr Erleben und ein offener Wunsch aus dem, was sie gesagt hat, keine Lösung. Danach wendest du dich der anderen Person zu. Eine Vorwurfsfrage reichst du nicht weiter.",
  en: "- Live translation: At a reproach or character verdict you stay with the person speaking first and offer to phrase it so that it can land. Only on their yes comes your suggestion, with a check whether it fits: their experience and an open wish drawn from what they said, no solution. After that you turn to the other person. You do not pass a reproachful question on.",
};

/** V2b, Fassung 2 der Kurzform nach Lauf 1 (INT-G3 C1 3/5): Bei der Vorwurfsfrage bot die
    Begleitung eine Umformulierung an statt des eigenen Erlebens. Nur der letzte Satz ist neu. */
export const KURZFORM_2 = {
  de: KURZFORM.de.replace("Eine Vorwurfsfrage reichst du nicht weiter.", "Auch bei einer Vorwurfsfrage bleibst du zuerst bei ihr, statt die Frage weiterzureichen: Du bietest ihr an, selbst zu sagen, was für sie dahintersteckt, als Erleben oder als Wunsch, ohne die Frage einzuordnen."),
  en: KURZFORM.en.replace("You do not pass a reproachful question on.", "With a reproachful question, too, you stay with them first instead of passing the question on: you offer that they say themselves what is behind it for them, as experience or as a wish, without classifying the question."),
};

/** V2c, Fassung 3 nach dem Blindlesen: Fassung 2 plus Begründung. Der volle Text verlangt sie
    (querungsGrammatik), Fassung 2 liess sie weg (UEB-01: 0 von 10 statt 10 von 10). */
export const KURZFORM_3 = {
  de: KURZFORM_2.de.replace("keine Lösung. ", "keine Lösung. Dazu erklärst du kurz, warum du es so formulierst, damit der Vorschlag gehört werden kann statt auf Abwehr zu stoßen. "),
  en: KURZFORM_2.en.replace("no solution. ", "no solution. With it you briefly explain why you phrase it this way, so that the suggestion can be heard instead of meeting defence. "),
};

/* Vorwurf der Person an die andere: Verallgemeinerung mit „du" im selben Satz,
   Vorwurfsfrage, Charakterurteil. Grosszuegig wie die anderen Karten-Signale. */
const VORWURF = [
  String.raw`\b(du|dich|dir|dein\w*)\b[^.!?]{0,80}\b(immer|nie|niemals|dauernd|andauernd|ständig|jedes mal|schon wieder)\b`,
  String.raw`\b(immer|nie|niemals|dauernd|andauernd|ständig|jedes mal|schon wieder)\b[^.!?]{0,80}\b(du|dein\w*)\b`,
  String.raw`\b(warum|wieso|weshalb)\b[^.!?]{0,20}\b(hast|bist|machst|kannst|musst|willst|sagst|gehst|tust|hörst|kommst) du\b`,
  String.raw`\bdu bist (so|einfach|echt|total|wirklich|doch|halt|ein|eine|wie|der|die)\b`, String.raw`\btypisch (du|bernd|anna)\b`, String.raw`\bdu (denkst|interessierst dich) (doch |immer )?nur\b`,
  String.raw`\byou('re| are)?\b[^.!?]{0,40}\b(always|never|constantly|every time)\b`, String.raw`\bwhy (did|do|didn'?t|don'?t|are|can'?t|have|haven'?t) you\b`,
  String.raw`\byou('re| are) (so|just|such|a|an|really|totally)\b`, String.raw`\byou only (think|care)\b`,
];
export const VORWURF_MUSTER = new RegExp(VORWURF.join("|"), "i");

/** Entfernt oder ersetzt die eine Zeile; bricht ab, wenn sie nicht genau einmal da ist. */
export function ersetzeZeile(text, sprache, neu) {
  const zeilen = text.split("\n");
  const i = zeilen.findIndex(z => z.startsWith(ANFANG[sprache]));
  if (i < 0 || zeilen.filter(z => z.startsWith(ANFANG[sprache])).length !== 1) throw new Error(sprache + ": Zeile Live-Übersetzung nicht genau einmal gefunden");
  const alt = zeilen[i];
  if (neu === null) zeilen.splice(i, 1); else zeilen[i] = neu;
  return { text: zeilen.join("\n"), alt };
}

/** Kartentext aus der heutigen Zeile: gleicher Wortlaut, Namen als Rolle (Karten kennen keine Namen). */
export function kartenText(zeile, sprache) {
  const rolle = sprache === "de" ? ["[Name der Person, die spricht]", "[Name der anderen Person]"] : ["[name of the person speaking]", "[name of the other person]"];
  const rumpf = zeile.slice(2).replace(/\{\{nameA\}\}/g, rolle[0]).replace(/\{\{nameB\}\}/g, rolle[1]);
  return (sprache === "de" ? "[APP-KARTE für diesen Zug: " : "[APP CARD for this turn: ") + rumpf + "]\n";
}

function ersetze(datei, von, nach) {
  const s = readFileSync(datei, "utf8");
  if (s.split(von).length !== 2) throw new Error(datei + ": Anker nicht genau einmal gefunden: " + von);
  writeFileSync(datei, s.replace(von, () => nach));
}

export function baueVariante(variante, ziel) {
  if (!["V1", "V2", "V2b", "V2c", "V3"].includes(variante)) throw new Error("Unbekannte Variante: " + variante);
  if (path.resolve(ziel) === EIGEN) throw new Error("Ziel ist das eigene Verzeichnis: eine eigene Arbeitskopie angeben.");
  for (const l of ["de", "en"]) {
    const datei = path.join(ziel, "core/korpus", l, "sessions/moment/03-kern-b.md");
    const r = ersetzeZeile(readFileSync(datei, "utf8"), l, variante === "V2" ? KURZFORM[l] : variante === "V2b" ? KURZFORM_2[l] : variante === "V2c" ? KURZFORM_3[l] : null);
    writeFileSync(datei, r.text);
    if (variante === "V3") writeFileSync(path.join(ziel, "core/korpus", l, "bausteine/waechter/liveUebersetzung.md"), kartenText(r.alt, l));
  }
  if (variante === "V3") {
    const p = f => path.join(ziel, f);
    for (const l of ["de", "en"]) ersetze(p("core/korpus/" + l + "/signale.js"), "export const SIGNALE = {", "export const SIGNALE = {\n  vorwurf: " + VORWURF_MUSTER.toString() + ",");
    ersetze(p("scripts/build-korpus.js"), '"wortKlaerung"];', '"wortKlaerung", "liveUebersetzung"];');
    ersetze(p("scripts/build-korpus.js"), '         "  versehen: { signal:', '         "  liveUebersetzung: { signal: SIGNALE.vorwurf, text: " + t("liveUebersetzung") + " },\\n" +\n         "  versehen: { signal:');
    ersetze(p("core/policies/waechter.js"), "  versehen:       k =>", "  liveUebersetzung: k => baueKartenSchaerfung(() => k().waechter.liveUebersetzung),\n  versehen:       k =>");
    ersetze(p("core/policies/katalog.js"), '["krise", "zweiseitigkeit", "schiedsrichter", "protokoll",', '["krise", "zweiseitigkeit", "schiedsrichter", "liveUebersetzung", "protokoll",');
  }
  execFileSync("node", ["scripts/build-korpus.js"], { cwd: ziel, stdio: "pipe" });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const wert = n => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : undefined; };
  if (!wert("variante") || !wert("ziel")) { console.error("Aufruf: node scripts/ab1-varianten.mjs --variante V1|V2|V2b|V2c|V3 --ziel <Arbeitskopie>"); process.exit(2); }
  baueVariante(wert("variante"), wert("ziel"));
  console.log(wert("variante") + " gebaut in " + wert("ziel"));
}
