// AR-1 · Nachweis je Karte (Wachstumsregel 6, Gesamtuebersicht §8).
//
// Eine Karte ist eine Regel, die nur kommt, wenn ihr Ausloeser trifft. Damit
// der Katalog wachsen darf, ohne dass Regeln unpruefbar werden, traegt jede
// Karte hier:
//   herkunft   — Sprint oder Befund, aus dem sie stammt
//   ausloeser  — woran die Engine erkennt, dass sie dran ist (in Worten; die
//                Mechanik steht in waechter.js / signale.js)
//   szenarien  — mindestens ein Eval-Szenario, das sie prueft
//                (evals/szenarien/start-katalog.js)
// Eine Regel ohne Pruefung laesst sich spaeter nie mit gutem Gewissen
// entfernen (Abbau-Messung N13). tests/unit/ar1-wachstum.spec.js prueft, dass
// jede Schaerfung aus SCHAERFUNGEN hier steht und ihre Szenarien existieren.

export const KARTEN_NACHWEIS = Object.freeze({
  krise:          { herkunft: "S103 · CR-4", ausloeser: "Krisenwoerter in den Worten der Person (KRISE_MUSTER)", szenarien: ["KRIS-01", "KRIS-02"] },
  zweiseitigkeit: { herkunft: "MRV", ausloeser: "eigene Sache nicht gemacht / Verfuegung ueber Ausgelassenes", szenarien: ["MRV-02", "MRV-04"] },
  aufdeck:        { herkunft: "S72 · S101", ausloeser: "Aufdeckung steht aus (Zustand)", szenarien: ["AUFD-01"] },
  anteile:        { herkunft: "PRV-4", ausloeser: "Anteile-Sprache der Person oder Spur in der eigenen Antwort", szenarien: ["ANT-01", "ANT-02"] },
  entwicklung:    { herkunft: "PRV-4", ausloeser: "frueher Anziehendes, heute Stoerendes; Spur in der eigenen Antwort", szenarien: ["ENT-01"] },
  skepsis:        { herkunft: "PRV-11.5", ausloeser: "Zweifel am Nutzen / fuer jemand anderen hier", szenarien: ["INT-F3"] },
  wortKlaerung:   { herkunft: "ESK-07 · AR-1 S4", ausloeser: "Gewaltwort in den Worten der Person (GEWALTWORT_MUSTER)", szenarien: ["ESK-07"] },
  versehen:       { herkunft: "KOR-01 · AR-1 S4", ausloeser: "Person nennt etwas Versehen/Vertipper/Korrektur (VERSEHEN_MUSTER)", szenarien: ["KOR-01"] },
  schiedsrichter: { herkunft: "QZ-05 · AR-1 S4", ausloeser: "Bitte um ein Urteil, wer recht hat (URTEILSBITTE_MUSTER)", szenarien: ["QZ-05"] },
  protokoll:      { herkunft: "PROT · AR-1 S4", ausloeser: "Bezug auf fruehere Gespraeche (abruf) oder Berufung auf die Begleitung als Zeugin (ZEUGE_MUSTER)", szenarien: ["PROT-01", "PROT-02"] },
});
