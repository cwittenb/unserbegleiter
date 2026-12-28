// AR-1 · S5 · Sprecher-Umschalter (N12, Entscheidung Auftraggeber 17.12.: F1 a, F2).
//
// In den geteilten Raeumen (Qualitaetszeit, Gemeinsame Aufloesung) teilen sich
// zwei Menschen ein Eingabefeld. Bis AR-1 stand im Prompt, wie die Begleitung
// erraet, wer schreibt (SPRECHER-KONVENTION, SPRECHER-KLARHEIT) — Eval SPR-05
// und MRV-01 zeigten, dass Raten auch mit vielen Regeln falsch liegt. Jetzt
// waehlt die Person beim Senden, wer schreibt: ein Knopf je Name und einer fuer
// beide. Die App setzt das Praefix als Tatsache; der Prompt braucht dafuer nur
// noch einen Satz.
//
// "Wir beide" (F2): ein gemeinsames Ja reicht fuer die Aufdeckung und
// Alltaegliches, nicht fuer Start-Okay, Auftraege und Persoenliches — das
// regelt die ZUSTIMMUNGS-GRAMMATIK, nicht die Oberflaeche.

/** Die Wahl: "a" | "b" | "beide". */
export const SPRECHER = Object.freeze(["a", "b", "beide"]);

const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Name(n) fuer die Wahl. `und` ist das Bindewort der Oberflaechensprache. */
export function sprecherName(wer, nameA, nameB, und = "und") {
  if (wer === "a") return nameA;
  if (wer === "b") return nameB;
  if (wer === "beide") return nameA + " " + und + " " + nameB;
  throw new Error("Unbekannte Sprecher-Wahl: " + wer);
}

/** Traegt der Text schon ein Namens-Praefix ("Anna: …", "Anna und Bernd: …")? */
export function hatPraefix(text, nameA, nameB) {
  const n = "(?:" + esc(nameA) + "|" + esc(nameB) + ")";
  return new RegExp("^\\s*" + n + "(?:\\s*(?:und|and|&|\\+)\\s*" + n + ")?\\s*:", "i").test(String(text || ""));
}

/** Text mit Praefix der gewaehlten Person(en). Ein selbst getipptes Praefix
 *  bleibt stehen — die Person hat es bewusst gesetzt (z. B. zwei Antworten in
 *  einer Nachricht: "Anna: Ja … Bernd: Ja …"). */
export function mitSprecher(text, wer, nameA, nameB, und = "und") {
  if (hatPraefix(text, nameA, nameB)) return text;
  return sprecherName(wer, nameA, nameB, und) + ": " + text;
}
