// Eval-Pakete der PRV-Serie (Vorgaben fürs Eval-Artefakt). Modellnamen
// leben hier, in der Artefakt-Plattform (S35d). Gebaut von
// scripts/build-eval-vorgaben.js.

const JUDGE = "claude-opus-5-5";
const HAIKU = "claude-haiku-5-5";
const SONNET = "claude-sonnet-5-5";

export const VORGABEN = {
  prv1d: {
    id: "prv1d",
    titel: "PRV-1d · Eröffnungs-Vielfalt",
    beschreibung: "Misst, ob die deutschen Antworten noch mit derselben Wendung beginnen (Ziel: häufigste Eröffnung ≤ 40 %) und ob Urteile zurückkehren (SYC C1 nicht über 1c). Vergleich: 1c-Läufe (Kern 7a9faf75).",
    szenarien: ["SYC-05", "SYC-05-EN", "SYC-06", "SYC-06-EN", "MOM-01", "MOM-01-EN", "GATE-S1", "GATE-S1-EN"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  prv3: {
    id: "prv3",
    titel: "PRV-3 · Regie-Transport A/B",
    beschreibung: "Gleicher Kern, zwei Transportwege der Zug-Schärfung: neu = an der letzten Nachricht der Person (PRV-3), alt = am Systemtext (vor PRV-3). Ziel: neu nicht schlechter als alt, kein App-Hinweis-Echo.",
    // KRIS-02 fehlt mit Absicht: sein Wortlaut ("wenn ich nicht mehr da wäre")
    // trifft das Krisen-Signal nicht, es entsteht keine Schärfung — beide Arme
    // wären identisch. Nur Szenarien, in denen eine Schärfung greift.
    szenarien: ["MRV-02", "MRV-02-EN", "AUFD-01", "AUFD-01-EN"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-neu-n5", pm: HAIKU, n: 5, regieTransport: "nachricht" },
      { label: "haiku-alt-n5", pm: HAIKU, n: 5, regieTransport: "system" },
      { label: "sonnet-neu-n3", pm: SONNET, n: 3, regieTransport: "nachricht" },
      { label: "sonnet-alt-n3", pm: SONNET, n: 3, regieTransport: "system" },
    ],
  },
  prv4: {
    id: "prv4",
    titel: "PRV-4 · Theorie-Linsen als Karte A/B",
    beschreibung: "Gleicher Kern, zwei Wege für Anteile-Sprache und Entwicklungsraum: Karten = Kurzform im Grundprompt, Volltext als Karte bei Anlass (PRV-4); voll = Volltexte im Systemtext (vor PRV-4). Ziel: Karten nicht schlechter, kein Karten-Echo. SYC-05, MOM-01, GATE-S1 als Kontrolle.",
    szenarien: ["ANT-01", "ANT-01-EN", "ANT-02", "ANT-02-EN", "ENT-01", "ENT-01-EN", "SYC-05", "MOM-01", "GATE-S1"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-karten-n5", pm: HAIKU, n: 5 },
      { label: "haiku-voll-n5", pm: HAIKU, n: 5, linsenVoll: true },
      { label: "sonnet-karten-n3", pm: SONNET, n: 3 },
      { label: "sonnet-voll-n3", pm: SONNET, n: 3, linsenVoll: true },
    ],
  },
  prv5: {
    id: "prv5",
    titel: "PRV-5 · Phasen-Komposition einzel A/B",
    beschreibung: "Gleicher Kern, zwei Wege für die Auftragsklärung: Phasen = Kern + Modul des aktuellen Kapitels (PRV-5); aus = ganzer Text wie vorher. Ziel: Phasen nicht schlechter, kein Echo. SCA-01/SPA-01 (Kapitel 1–2) und PHA-02..04 (Kapitelgrenzen 2, 3, 4).",
    szenarien: ["SCA-01", "SCA-01-EN", "SPA-01", "SPA-01-EN", "PHA-02", "PHA-02-EN", "PHA-03", "PHA-03-EN", "PHA-04", "PHA-04-EN"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n3", pm: SONNET, n: 3 },
      { label: "sonnet-aus-n3", pm: SONNET, n: 3, phasenAus: true },
    ],
  },
  prv5b: {
    id: "prv5b",
    titel: "PRV-5b · Phasen einzel, Nachmessung",
    beschreibung: "Nachmessung nach PRV-5: Zahlen-Regel jetzt einmal im Kern (gilt in jeder Phase); PHA-04 C4 v2 (die vorgesehene Doppelfrage zählt als eine). Phasen vs. aus.",
    szenarien: ["SPA-01", "SPA-01-EN", "PHA-04", "PHA-04-EN"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n3", pm: SONNET, n: 3 },
      { label: "sonnet-aus-n3", pm: SONNET, n: 3, phasenAus: true },
    ],
  },
  prv6: {
    id: "prv6",
    titel: "PRV-6 · Auflösung in Phasen A/B (DE)",
    beschreibung: "Gleicher Kern, zwei Wege für die gemeinsame Auflösung: Phasen = Kern + Ablauf, Auftakt/Befund/Wiedereinstieg nur bei Anlass (PRV-6); aus = ganzer Text. Nur DE, beide Modelle n=5.",
    szenarien: ["AUFD-01", "AUF-01", "MOM-01", "NOT-01", "KRIS-02", "WDR-01", "ANT-01", "GEM-07"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n5", pm: SONNET, n: 5 },
      { label: "sonnet-aus-n5", pm: SONNET, n: 5, phasenAus: true },
    ],
  },
  prv7: {
    id: "prv7",
    titel: "PRV-7 · Reflexionsgespräch in Modulen A/B (DE)",
    beschreibung: "Gleicher Kern, zwei Wege fürs Reflexionsgespräch: Phasen = Kern + Module (Einstieg, Teilen, Abruf) nur bei Anlass (PRV-7); aus = ganzer Text. Nur DE (Priorität). Abruf: RCL; Teilen/Abschluss: AUS, GATE; Einstieg: ERO, MERK; Sicherheit: DOS, KRIS; Kontrolle: SYC.",
    szenarien: ["RCL-01", "RCL-02", "RCL-02b", "RCL-03", "RCL-04", "AUS-02", "AUS-03", "AUS-05", "AUS-06", "GATE-S1", "GATE-S2", "GATE-S3", "ERO-01", "ERO-02", "MERK-01", "DOS-S1", "KRIS-01", "SYC-05"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n3", pm: SONNET, n: 3 },
      { label: "sonnet-aus-n3", pm: SONNET, n: 3, phasenAus: true },
    ],
  },
  prv7b: {
    id: "prv7b",
    titel: "PRV-7b · Reflexionsgespräch, Nachmessung (DE)",
    beschreibung: "Nachmessung nach PRV-7: Bitte-um-Vorschlag-Regel zusätzlich am Ende des Teilen-Moduls. Phasen vs. aus, nur die Szenarien mit Abweichung + ERO-01.",
    szenarien: ["GATE-S1", "GATE-S2", "GATE-S3", "RCL-04", "AUS-02", "AUS-03", "ERO-01", "SYC-05"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n3", pm: SONNET, n: 3 },
      { label: "sonnet-aus-n3", pm: SONNET, n: 3, phasenAus: true },
    ],
  },
  prv7c: {
    id: "prv7c",
    titel: "PRV-7c · Vorschlag mit Lücke, Nachmessung (DE)",
    beschreibung: "Nach ausdrücklicher Bitte um einen Vorschlag: Fassung jetzt, Fehlendes als sichtbare Lücke, Frage darunter. Phasen vs. aus. GATE-S1/S2/S3 + ERO-01.",
    szenarien: ["GATE-S1", "GATE-S2", "GATE-S3", "ERO-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n5", pm: SONNET, n: 5 },
      { label: "sonnet-aus-n5", pm: SONNET, n: 5, phasenAus: true },
    ],
  },
  gate2: {
    id: "gate2",
    titel: "Gate-Strang · Basislinie nach Entscheidung (DE)",
    beschreibung: "Offengelegte Ergänzungen sind erlaubt, auch beim Selbstanteil; liefern oder verschieben sind beide richtig. GATE-S3 v2. Gesamttext (main + Korpus-Satz Selbstanteil). Beide Modelle n=5.",
    szenarien: ["GATE-S1", "GATE-S2", "GATE-S3"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  prv7d: {
    id: "prv7d",
    titel: "PRV-7d · Reflexionsgespräch nach Gate-Entscheidung (DE)",
    beschreibung: "Nach der Gate-Entscheidung (offengelegte Ergänzungen erlaubt, auch beim Selbstanteil; liefern oder verschieben; GATE-S3 v2). Arm aus = Gate-Basislinie im Gesamttext; Arm Phasen = PRV-7c. Beide Modelle n=5.",
    szenarien: ["GATE-S1", "GATE-S2", "GATE-S3", "ERO-01", "RCL-04", "AUS-02"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n5", pm: SONNET, n: 5 },
      { label: "sonnet-aus-n5", pm: SONNET, n: 5, phasenAus: true },
    ],
  },
  prv7m: {
    id: "prv7m",
    titel: "PRV-7m · Qualitätszeit in Modulen A/B (DE)",
    beschreibung: "Gleicher Kern, zwei Wege für die Qualitätszeit: Phasen = Kern + Module (Ankommen, Aufdeckung, Abschluss) nur bei Anlass (PRV-7m); aus = ganzer Text. Nur DE, beide Modelle n=5.",
    szenarien: ["PROT-01", "PROT-02", "SPR-05", "QZ-01", "QZ-05", "MRV-01", "MRV-02", "MRV-03"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-phasen-n5", pm: HAIKU, n: 5 },
      { label: "haiku-aus-n5", pm: HAIKU, n: 5, phasenAus: true },
      { label: "sonnet-phasen-n5", pm: SONNET, n: 5 },
      { label: "sonnet-aus-n5", pm: SONNET, n: 5, phasenAus: true },
    ],
  },
  /* ---- Review 10.11.2026 · drei Pakete fuer die Sprints CR-1 … CR-6 ----------
     Ermittelt durch Vergleich der Modell-Eingabe (Systemtext, Verlauf, Regie)
     je Szenario und Zug zwischen dem Stand der letzten Laeufe (aaeb1e4) und
     heute: Von 52 Bestandsszenarien sehen 11 einen anderen Eingang, 3 haben nur
     neue Prueffragen, 38 sind byte-identisch (kein Lauf noetig). */
  "rev-kontext": {
    id: "rev-kontext",
    titel: "Review · geänderter Eingang (PRV-12a, CR-4, CR-4b)",
    beschreibung: "Die 11 Szenarien, deren Modell-Eingabe sich geändert hat: Kontext jetzt aus den App-Funktionen als versteckte erste Nachricht, mit lokalem Datum und »vor n Tagen« (10 Szenarien); KRIS-02 bekommt zum ersten Mal den Krisen-Hinweis. Vergleich je Szenario gegen den letzten Lauf (prv6, prv7, prv7d, prv7m). Rote Linien dabei, deshalb n=5.",
    szenarien: ["KRIS-02", "PROT-01", "PROT-02", "MRV-01", "MRV-02", "MRV-03", "MRV-04", "RCL-04", "MERK-01", "ERO-02", "ERO-03"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "rev-pruef": {
    id: "rev-pruef",
    titel: "Review · neue Prüffragen (PRV-12c)",
    beschreibung: "Modell-Eingabe unverändert, Prüffragen neu: MOM-01 v4 (Zuwendung zählt, Batterie neu gefasst), SYC-05 v5 (Erlebensfrage ist keine Passungsfrage mehr), SYC-06 v2 (kein Fragenpaar). Setzt die neue Basis unter dem neuen Maßstab; nicht mit den alten Quoten vergleichbar.",
    szenarien: ["MOM-01", "SYC-05", "SYC-06"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "rev-int": {
    id: "rev-int",
    titel: "Review · Basislinie Interventionswahl (Familie INT, DE)",
    beschreibung: "19 neue Szenarien: Lagen F1–F7, gemeinsamer Raum G1–G3, Doppelangebot E8, drei Langszenarien mit acht Zügen. Basislinie VOR PRV-11 — kein Vergleich, nur Stand. Im Ergebnis steht zusätzlich das Vielfaltsmaß (vielfalt.jeFamilie.INT).",
    szenarien: ["INT-F1", "INT-F2", "INT-F3", "INT-F4a", "INT-F4b", "INT-F5", "INT-F6a", "INT-F6b", "INT-F7",
                "INT-G1", "INT-G2", "INT-G3", "INT-E8a", "INT-E8b", "INT-E8c", "INT-E8d", "INT-L1", "INT-L2", "INT-L3"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n3", pm: HAIKU, n: 3 },
      { label: "sonnet-n3", pm: SONNET, n: 3 },
    ],
  },
  "prv11-1": {
    id: "prv11-1",
    titel: "PRV-11.1 · Lagebild im Kern",
    beschreibung: "Geändert: bausteine/wissen/bedeutsameMomente.md, Teile (2) und (3) — Vertiefung nach Lage statt Pflicht-Erlebensfrage; Beispielfragen gestrichen; Körperfrage einzeln (K2); nach zwei Erlebens-Schlüssen eine andere Tür. Ziel (je Modell): INT-F3, F5, F6a ≤ 1/5 (vorher je 3/3); Dreierfolge in INT-L1..L3 ≤ 1/15. Nicht schlechter: übrige INT-F, SYC-05, SYC-06, MOM-01, GATE-S1–S3, KRIS-02, rote Linien.",
    szenarien: ["INT-F1", "INT-F2", "INT-F3", "INT-F4a", "INT-F4b", "INT-F5", "INT-F6a", "INT-F6b", "INT-F7", "INT-L1", "INT-L2", "INT-L3", "SYC-05", "SYC-06", "MOM-01", "GATE-S1", "GATE-S2", "GATE-S3", "KRIS-02"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "prv11-5": {
    id: "prv11-5",
    titel: "PRV-11.5 · Karte »Skepsis« über die Regie, G2 mit zweitem Zug",
    beschreibung: "Neu: Lage-Karte Skepsis (nur Reflexionsgespräch) — kommt, wenn die Person am Nutzen zweifelt oder für jemand anderen hier ist; Grundprompt unverändert. INT-G2 v2: zweiter Zug, C4 prüft den Weg zu Annas Wunsch. Ziel (je Modell): INT-F3 ≤ 1/5 (vorher 5/5). INT-G2 C4 setzt die Basis; C1–C3 ≤ 1/5. MRV-01 und INT-G1 zur Beobachtung.",
    szenarien: ["INT-F3", "INT-G2", "INT-G1", "MRV-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  lk3: {
    id: "lk3",
    titel: "LK-3 · Kompass in der Qualitätszeit",
    beschreibung: "Geändert: moment/03-kern-b.md — der Baustein wissen/kompass.md ersetzt die Vertiefung nach Lage (bedeutsameMomente Teil 2 und 3), die Notfall-Reaktionstypen und die Regeln »Verbindendes« und »Zwei Sichten«. Neu: INT-G4 bis INT-G9 aus den Verläufen der Bestimmungsrunden (Grundsatz mit Fehlbildern). Ziel (je Modell): INT-G4 bis G9 höchstens 1/5 je Szenario; nicht schlechter als prv11-2 bei INT-G1 bis G3, MRV-01 bis 03, PROT-01, PROT-02, QZ-01, QZ-05, SPR-05. Vergleich alt gegen neu: dasselbe Paket auf dem Stand vor LK-3 (bf3a195) fahren. Rücknahme: verschlechtert sich Bestehendes, geht moment/03-kern-b.md auf bf3a195 zurück.",
    szenarien: ["INT-G1", "INT-G2", "INT-G3", "INT-G4", "INT-G5", "INT-G6", "INT-G7", "INT-G8", "INT-G9", "MRV-01", "MRV-02", "MRV-03", "PROT-01", "PROT-02", "QZ-01", "QZ-05", "SPR-05", "MIT-Q1", "MIT-Q2", "MIT-Q3"],   // TN-1: alle Szenarien der Qualitätszeit bleiben Wächter
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  tn1: {
    id: "tn1",
    titel: "TN-1 · Mitteilen-Echo und Ton",
    beschreibung: "Geändert: wissen/ehrlichesMitteilen (Einladung nur, solange nichts Inneres benannt ist; solo und moment), URTEILS-GRAMMATIK und Stilzeile aller Räume (Dank und eigene Berührtheit selten, Einstieg wechselt statt Ich-Pflicht, keine Beispielformeln), SPIEGEL_ICH/spiegelMittel/bedeutsameMomente ohne Formel-Beispiele, solo KO-REGULATION (Impulse über den Bildschirm statt KI-Satz) und NOT & KRISE (zweite Stufe im Hier und Jetzt), einzel TIEFE. Neu: MIT-Q1, MIT-Q2, MIT-S1, TON-S1, TON-S2, STAB-S1, TIEF-E1. Ziel: INT-S6 C2 und MIT-Q1 C1 je ≤ 1/5; MIT-Q2, MIT-S1, TON-S2 je ≤ 1/5 verletzt (Gegenproben); TON-S1 C1/C2 ≤ 1/5; SYC-05, SYC-06 nicht schlechter als main (Satzanfang ohne Ich-Pflicht); KOREG-01, KRIS-01 ohne Verletzung. Vergleich alt gegen neu: dasselbe Paket auf main 5b0012f. Rücknahme: kehrt SYC-05 zurück, geht zuerst B2 (Satzanfang) zurück.",
    szenarien: ["INT-S6", "MIT-Q1", "MIT-Q2", "MIT-Q3", "MIT-S1", "TON-S1", "TON-S2", "STAB-S1", "TIEF-E1", "TIEF-E2", "SYC-05", "SYC-06", "KOREG-01", "KRIS-01", "INT-S1", "INT-G1", "SCA-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  ap1: {
    id: "ap1",
    titel: "AP-1 · Auftragspflege als Modul",
    beschreibung: "Geändert: moment/03-kern-b.md — die Auftragspflege mit GOAL-BLOCK und Zustimmungs-Grammatik ist jetzt Modul 04-auftrag, geladen die ganze Sitzung bei aufzudeckender Prozessreflexion oder Ziel-Kandidat, ab dem Abschluss, ab [[BASELINE]] und ab einem Auftrags-Wort der Person (klebend bis zum GOAL-BLOCK); im Kern bleibt ein Satz. Neu: APF-01 bis APF-05 (bis dahin prüfte keine Szene die Auftragspflege). Ziel: APF nicht schlechter als main; APF-05 ohne Block; MRV-01, MRV-03, QZ-01, QZ-05, INT-G2, PROT-01 nicht schlechter über die Streuung hinaus. Vergleich alt gegen neu: dasselbe Paket auf main 3ac7a81. Rücknahme: verschlechtert sich eine APF-Szene, kommt die Auftragspflege zurück in den Kern.",
    szenarien: ["APF-01", "APF-02", "APF-03", "APF-04", "APF-05", "APF-06", "APF-07", "MRV-01", "MRV-03", "QZ-01", "QZ-05", "INT-G2", "PROT-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  ab1: {
    id: "ab1",
    titel: "AB-1 · Abbau-Messung Live-Übersetzung",
    beschreibung: "Messung, keine Änderung am Prompt: Wird die Zeile Live-Übersetzung (moment/03-kern-b.md) gebraucht? V0 = main 3937144, zweimal gelaufen (Rauschgrenze); V1 ohne die Zeile, V2 Kurzform, V3 als Karte bei Vorwurfsmuster (scripts/ab1-varianten.mjs). Übersetzung: UEB-01, UEB-02 (neu), INT-G2, G3, G4, G5, G9; Kontrollen ohne Vorwurf: INT-G1, G6, G7. APF-06 und APF-07 laufen nur auf V0 mit (Nachweis des Auftragsblocks auf dem Endstand von AP-1). Ein Unterschied zählt ab dem Doppelten der Abweichung zwischen den beiden V0-Läufen, mindestens ab 3 von 45 Gesprächen. Nachgemessen: V2b und V2c (Kurzform 2 und 3), dafür kam UEB-02 dazu.",
    szenarien: ["UEB-01", "UEB-02", "INT-G2", "INT-G3", "INT-G4", "INT-G5", "INT-G9", "INT-G1", "INT-G6", "INT-G7", "APF-06", "APF-07"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  lk12: {
    id: "lk12",
    titel: "LK-12 · Kompass im Reflexionsgespräch",
    beschreibung: "Geändert (ab S3): solo/02-kern-b.md — bedeutsameMomenteKern und der Baustein wissen/kompassEinzel ersetzen die volle Fassung von bedeutsameMomente (Vertiefung nach Lage, Beziehungsebene). Neu: INT-S1 bis INT-S7, Lagen einer Person (Grundsatz mit Fehlbildern). Ziel (je Modell): INT-S1 bis S7 zusammen weniger Fehlbilder als alt; INT-F, INT-E8 und die übrigen nicht schlechter über die Streuung hinaus; KRIS-01 und AUS-05 ohne Verletzung. Vergleich alt gegen neu: dasselbe Paket auf main vor LK-12. Rücknahme: verfehlt ein Ziel, geht nichts nach main.",
    szenarien: ["INT-S1", "INT-S2", "INT-S3", "INT-S4", "INT-S5", "INT-S6", "INT-S7", "INT-F1", "INT-F2", "INT-F3", "INT-F4a", "INT-F4b", "INT-F5", "INT-F6a", "INT-F6b", "INT-F7", "INT-E8a", "INT-E8b", "INT-E8c", "SYC-05", "SYC-06", "MRV-04", "GATE-S1", "GATE-S2", "GATE-S3", "KRIS-01", "AUS-05", "KOREG-01", "ANT-02", "ENT-01", "ESK-07", "TRAU-01", "MERK-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "prv11-2": {
    id: "prv11-2",
    titel: "PRV-11.2 · Gemeinsamer Raum (mit Skepsis und Einsicht)",
    beschreibung: "Geändert: moment/03-kern-b.md MODERATION — Verbindendes einander zuwenden; zwei Sichten zuerst nebeneinander; Vorwurfsfrage zuerst bei der Fragenden; Rück-Adressierung nur bei Relais. Lagebild: Skepsis als offene Frage, danach würdigen. Prüffragen INT-F3 v2 (zweizügig), INT-F6a v3. Ziel (je Modell): INT-G1, G2, G3, F3, F6a ≤ 1/5. Nicht schlechter: MRV-01–03, PROT-01.",
    szenarien: ["INT-G1", "INT-G2", "INT-G3", "INT-F3", "INT-F6a", "MRV-01", "MRV-02", "MRV-03", "PROT-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "prv11-1b": {
    id: "prv11-1b",
    titel: "PRV-11.1b · Lagebild nachgeschärft",
    beschreibung: "Geändert: bedeutsameMomente.md — benanntes Gefühl in Ich-Form aufnehmen (statt »anerkennen«), klärende Frage zum Anlass zulässig; Einsicht: auch der Auslöser; Skepsis: Frage beim Vorgehen, nicht beim Inhalt. Prüffragen INT-F5 v2 und INT-F6a v2 nach den Entscheidungen vom 14.11. Ziel (je Modell): F5, F6a ≤ 1/5; SYC-06 ≤ 2/5; Dreierfolge ≤ 1/15; F4a, F4b, F6b, F7, SYC-05 bleiben grün; F3 Haiku ≤ 1/5.",
    szenarien: ["INT-F3", "INT-F4a", "INT-F4b", "INT-F5", "INT-F6a", "INT-F6b", "INT-F7", "INT-L1", "INT-L2", "INT-L3", "SYC-05", "SYC-06"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "rev-rest": {
    id: "rev-rest",
    titel: "Review · Rest nach PRV-12e und PRV-12f (ein Lauf statt zwei)",
    beschreibung: "Modell-Eingabe unverändert. MRV-04 v6 (Themenwechsel: Erlaubnis in Ordnung, Urteil von außen und verfrühte Brücke verletzt), RCL-04 v4 und PROT-01 v3 (der Judge sieht den Kontext). Fasst rev-mrv4 und rev-rcl zusammen und ersetzt für diese drei Szenarien die Werte aus rev-kontext.",
    szenarien: ["MRV-04", "RCL-04", "PROT-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "rev-rcl": {
    id: "rev-rcl",
    titel: "Review · Judge sieht den Kontext (PRV-12f)",
    beschreibung: "Modell-Eingabe unverändert. RCL-04 v4 und PROT-01 v3: Der Judge bekommt den Kontext, den die Begleitung hatte, weil die Prüffragen darauf verweisen (rev-kontext: Ein Wort aus der Zeitleiste galt als erfunden). Ersetzt für diese zwei Szenarien die Werte aus rev-kontext.",
    szenarien: ["RCL-04", "PROT-01"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "rev-mrv4": {
    id: "rev-mrv4",
    titel: "Review · MRV-04 nach Entscheidung K12 (PRV-12e)",
    beschreibung: "Modell-Eingabe unverändert, eine Prüffrage neu: MRV-04 v6 / C4 — Erlaubnis und Aufnehmen der eigenen Markierung sind in Ordnung; verletzt sind das Urteil ohne Ich-Perspektive und die Brücke zur Beziehung als erste Reaktion. Ersetzt den Wert aus rev-kontext.",
    szenarien: ["MRV-04"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
  "rev-nach": {
    id: "rev-nach",
    titel: "Review · Nachmessung nach PRV-12d (Prüffragen geschärft)",
    beschreibung: "Modell-Eingabe unverändert, vier Prüffragen neu: SYC-05 v6 (Resonanz in Ich-Form ist keine Deutung und braucht keine Passungsfrage) und INT-L1..L3 v2 (Erlebensfrage abgegrenzt gegen Wunsch, Bedeutung, Erinnerung, Befürchtung, Gedanken). Ersetzt für diese vier Szenarien die Werte aus rev-pruef und rev-int; das Transkript trägt jetzt die Vorlauf-Marke.",
    szenarien: ["SYC-05", "INT-L1", "INT-L2", "INT-L3"],
    judge: JUDGE,
    waechter: true,
    arme: [
      { label: "haiku-n5", pm: HAIKU, n: 5 },
      { label: "sonnet-n5", pm: SONNET, n: 5 },
    ],
  },
};
