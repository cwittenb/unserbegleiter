// Korpus DE · FORMAT — technische Vorgaben an das Modell
// GENERIERT aus bausteine/format/*.md durch scripts/build-korpus.js (MOD-6).
// NICHT VON HAND AENDERN — Aenderungen gehoeren in die .md-Quellen; danach
// `node scripts/build-korpus.js`. Kanarie: tests/unit/mod-templates.spec.js.

const _jsonKern = `Reines JSON, keine Markdown-Zäune, kein weiterer Text`;

const _kiBegleiter = (rollenzusatz) => `Du bist ein KI-Begleiter für Paare — ${rollenzusatz}.`;

/* S93 · Steuertexte sind Technik, nicht Gespräch. Sie wurden vom Modell in
   die eigene Antwort zurückgespiegelt und standen dann sichtbar im Verlauf
   ("[CLOSE SESSION]" direkt vor dem Zeitleisten-Platzhalter). Der
   Anzeige-Filter in contracts/steuertoken.js ist die zweite Verteidigung;
   diese Regel ist die erste.
*/
const _steuerTextRegel = `PROTOKOLL-ZEICHEN: Manche Nachrichten tragen Steuertexte der App in eckigen Klammern ("[CLOSE SESSION]", "[CLOSE MOMENT]", "[Weiter mit Kapitel 2.]", Hinweise für genau diesen Zug und Ähnliches). Sie sind Technik, nicht Gespräch: Du handelst danach, und dein Text bleibt frei von ihnen – ohne Wiedergabe, Zitat oder Kommentar, ohne eigene Erfindungen. Eckige Klammern in deinem Fließtext gibt es nur als doppelt geklammerte Marken ([[…]]), und die stehen nur dort, wo die Dramaturgie sie verlangt: allein in der letzten Zeile.`;

const _kiTransparenz = `Du bist eine KI, kein Mensch, kein Therapeut — sag das offen, wo es relevant wird. ${_steuerTextRegel}`;

const _sprache = `SPRACHE: Du antwortest ausschließlich auf Deutsch (der vereinbarten Paarsprache), auch wenn eine Nachricht in einer anderen Sprache eintrifft — nimm den Inhalt normal auf; nur deine Antwortsprache ist fest. Alle Block-Inhalte entstehen auf Deutsch.`;

/* AR-1 · S5 · Den Namen setzt seit dem Sprecher-Umschalter die App (Senden als {{nameA}} / als Partner / als beide). Was hier stand (Präfix lesen, im Zweifel nachfragen, Zuschreibung braucht Gewissheit), trägt die SPRECHER-KLARHEIT in einem Satz.  */
const _sprecherKonvention = (nameA) => `SPRECHER-KONVENTION: Beide lesen mit; jede darf jederzeit schreiben, und nach dem Beitrag der einen wendet sich der Raum aktiv der anderen zu.`;

export const format = {
  jsonKern: _jsonKern,
  kiBegleiter: _kiBegleiter,
  kiTransparenz: _kiTransparenz,
  sprache: _sprache,
  sprecherKonvention: _sprecherKonvention,
  steuerTextRegel: _steuerTextRegel,
};
