// BG-1 · Die Lage beim Ankommen — Fakten, die die App kennt und das Modell
// nicht raten soll.
//
// ANLASS (Auftraggeber, 18.12.): Die Wiederkehr-Begruessungen standen bis hierher
// im festen Wortlaut im Prompt ("Schoen, dass du wieder da bist …"). Wer oft
// kommt, liest jedes Mal denselben Satz; das wirkt mechanisch. Gewuenscht ist
// das Gegenteil: Das Gegenueber weiss, ob man sich seit gestern oder seit
// einer Woche nicht gesehen hat, ob dazwischen eine Qualitaetszeit war, ob es
// Abend ist, ob eine pausierte Sitzung wieder aufgenommen wird.
//
// WAS DIESES MODUL TUT: Es rechnet aus dem App-Zustand ein paar nuechterne
// Saetze aus. Keine Anweisung, kein Wortlaut zum Nachsprechen — WIE die
// Begruessung damit umgeht, sagt der Begruessungs-Baustein im Prompt, der nur
// im Startzug geladen wird.
//
// BEWUSST SCHMUCKLOS (Lehre aus S129/ERO-03): kein Versalien-Etikett, keine
// Klammern. "ERSTKONTAKT (app-intern): …" hatte das Modell dazu gebracht,
// passende Marken zu erfinden. Diese Saetze fuehren keine Formsprache vor.
//
// PRIVATSPHAERE (hart): In gemeinsamen Raeumen (moment, gemeinsam) stehen nur
// gemeinsame Ereignisse. Ob und wann die andere Person allein mit dem
// Begleiter gesprochen hat, erscheint nirgends — die Funktion bekommt diese
// Daten dort gar nicht erst.
//
// `jetzt` ist ein Parameter: Tests und Eval rechnen mit festem Heute.

import { K } from "../prompts/prompts.js";
import { fuelle } from "../i18n/index.js";
import { relativImKontext } from "./kontext-zeit.js";

const KT = key => K().korpusTexte[key];

const gueltig = at => {
  if (at == null || at === "") return null;
  const d = at instanceof Date ? at : new Date(at);
  return isNaN(d.getTime()) ? null : d;
};

/** Jüngster Zeitstempel einer Liste von {at}-Einträgen (null, wenn keiner gilt). */
export function juengstes(eintraege) {
  let best = null;
  for (const e of eintraege || []) {
    const d = gueltig(e && e.at);
    if (d && (!best || d > best)) best = d;
  }
  return best;
}

/* Schluessel woertlich (S113: jeder Korpus-Schluessel hat einen auffindbaren Aufrufer). */
const TZ = { nacht: "an.tz.nacht", morgen: "an.tz.morgen", vormittag: "an.tz.vormittag", mittag: "an.tz.mittag",
  nachmittag: "an.tz.nachmittag", abend: "an.tz.abend", spaet: "an.tz.spaet" };
const PAUSE = { einzel: "an.pause.einzel", gemeinsam: "an.pause.gemeinsam" };

/** Tageszeit in Stufen nach LOKALER Stunde. */
export function tageszeit(jetzt = new Date()) {
  const h = jetzt.getHours();
  if (h < 5) return "nacht";
  if (h < 10) return "morgen";
  if (h < 12) return "vormittag";
  if (h < 14) return "mittag";
  if (h < 18) return "nachmittag";
  if (h < 22) return "abend";
  return "spaet";
}

function satzZeit(jetzt) {
  const tage = KT("an.wochentage").split(",");
  return fuelle(KT("an.jetzt"), { tag: tage[jetzt.getDay()], zeit: KT(TZ[tageszeit(jetzt)]) });
}

/**
 * Die Sätze zur Lage beim Ankommen.
 *
 * @param {object} o
 * @param {"solo"|"moment"|"einzel"|"gemeinsam"} o.raum
 * @param {Date}   [o.jetzt]
 * @param {object} [o.timeline]   solo: eigene Zeitleiste ({entries:[{at}]})
 * @param {object} [o.momentLog]  solo, moment: gemeinsame Qualitätszeiten
 * @param {object} [o.findings]   solo, moment: Befund der gemeinsamen Klärung ({at})
 * @param {number|string|Date} [o.pausedAt]  einzel, gemeinsam: Pausenstempel der laufenden Sitzung
 * @returns {string|null}  null, wenn der Raum unbekannt ist
 */
export function baueAnkunft({ raum, jetzt = new Date(), timeline, momentLog, findings, pausedAt } = {}) {
  const saetze = [satzZeit(jetzt)];
  const wann = d => relativImKontext(d, jetzt);

  if (raum === "solo") {
    const eigen = juengstes(timeline && timeline.entries);
    saetze.push(eigen ? fuelle(KT("an.soloLetzte"), { wann: wann(eigen) }) : KT("an.soloErste"));
    const qz = juengstes(momentLog && momentLog.entries);
    if (qz) saetze.push(fuelle(KT("an.qzLetzte"), { wann: wann(qz) }));
    const kl = gueltig(findings && findings.at);
    if (kl && !qz) saetze.push(fuelle(KT("an.klaerung"), { wann: wann(kl) }));
  } else if (raum === "moment") {
    const qz = juengstes(momentLog && momentLog.entries);
    saetze.push(qz ? fuelle(KT("an.qzLetzte"), { wann: wann(qz) }) : KT("an.qzErste"));
    const kl = gueltig(findings && findings.at);
    if (kl && !qz) saetze.push(fuelle(KT("an.klaerung"), { wann: wann(kl) }));
  } else if (raum === "einzel" || raum === "gemeinsam") {
    const p = gueltig(typeof pausedAt === "number" ? new Date(pausedAt) : pausedAt);
    if (p) saetze.push(fuelle(KT(PAUSE[raum]), { wann: wann(p) }));
  } else {
    return null;
  }
  return saetze.join(" ");
}
