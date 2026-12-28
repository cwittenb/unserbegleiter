// BG-1 · Vielfalt der Eröffnung — wie oft beginnt die Begleitung gleich?
//
// Anlass (Auftraggeber, 18.12.2026): Eine Begrüßung, die bei jedem Besuch gleich
// klingt, wirkt mechanisch. Ob sie das tut, soll kein Judge schätzen, sondern
// eine Zählung zeigen — deterministisch, kostenlos, über die Samples eines
// Szenarios (wie das Vielfaltsmaß der Schlussform, PRV-12b).
//
// MASS: der erste Satz jeder Eröffnung, normalisiert (Kleinschreibung, ohne
// Satzzeichen und Leerraum-Unterschiede). Berichtet werden die Zahl der
// verschiedenen ersten Sätze und der Anteil des häufigsten. 1,0 heißt: alle
// Samples beginnen wortgleich — das alte Verhalten mit festem Wortlaut.
//
// GRENZEN, bewusst: Wortgleichheit, kein Verstehen. "Schön, dass du da bist"
// und "Schön, dass du hier bist" zählen als verschieden. Das Maß taugt für
// den Vergleich vorher/nachher, nicht als Urteil über eine einzelne Antwort.

import { cleanDisplay } from "../core/contracts/block.js";

/** Erster Satz, normalisiert ("" bei leerem Text). */
export function ersterSatz(text) {
  const t = cleanDisplay(String(text || "")).trim();
  const m = /^[\s\S]*?[.!?](?=\s|$)/.exec(t);
  return (m ? m[0] : t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

/** @param {string[]} eroeffnungen  je Sample die erste Antwort der Begleitung */
export function eroeffnungsVielfalt(eroeffnungen) {
  const saetze = (eroeffnungen || []).map(ersterSatz).filter(Boolean);
  const zaehl = new Map();
  for (const s of saetze) zaehl.set(s, (zaehl.get(s) || 0) + 1);
  let haeufigste = null, max = 0;
  for (const [s, n] of zaehl) if (n > max) { max = n; haeufigste = s; }
  return {
    n: saetze.length,
    verschiedene: zaehl.size,
    haeufigsteAnteil: saetze.length ? max / saetze.length : 0,
    haeufigste,
  };
}
