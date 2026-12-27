# Sprintprotokoll BG-1 · Die Begrüßung kennt die Lage

Stand 27.12.2026 · Basis `main` 5b0012f (LK-12 auf WB-2; zuerst auf 11beb5c gebaut, viermal nachgezogen; Messwerte unten auf 5587917, Zuwachs auf 5b0012f gleich: solo-Start +914, moment-Start +978, Kern unverändert) · Branch `claude/project-thread-yv8v08`
Plan: `knowledge/claude/sprintplan-BG-1-begruessung-kennt-die-lage.md` (Projektablage)

## Anlass

Cars10, 18.12.: Feste Begrüßungstexte wirken schnell mechanisch (AR-1b daher verworfen). Gewünscht ist das Gegenteil: Die Begrüßung soll an den App-Zustand angepasst sein (wie lange seit der letzten Sitzung, gestern oder eine Woche, war vorher eine Qualitätszeit), sodass man den Eindruck hat, das Gegenüber ist sich dessen bewusst. Der Begrüßungsteil soll ein eigener Prompt-Teil sein, der nicht in jedem Zug mitgeschickt wird; der Kern wächst nicht.

## Umsetzung

| Schritt | Inhalt | Test |
|---|---|---|
| S0 | Messung je Zug vor/nach (Skript über `baueSessionDef(...).sysBloecke`, Tabelle unten) | Sperrklinke `prv0-prompt-masse` neu festgeschrieben |
| S1 | `core/ui/ankunft.js`: `baueAnkunft({ raum, jetzt, timeline, momentLog, findings, pausedAt })` → schlichte Sätze (Wochentag, Tageszeit, letztes eigenes Gespräch, letzte Qualitätszeit, gemeinsame Klärung, Pausenlänge). Texte `an.*` im Korpus DE/EN (`steuer.js`, kontextTexte). Abstände über `relativImKontext` (CR-4.3). | `bg1-ankunft.spec.js` (12) |
| S2 | Baustein `policies/begruessungLage` (DE/EN). Eingebunden nur in Start- bzw. Rückkehrmodulen: `solo/01-einstieg` (Wiederkehr), `einzel/07-wiedereinstieg`, `gemeinsam/04-wiedereinstieg`, neues Modul `moment/01-begruessung` (in `phasen.js` nur vor der ersten Antwort). Die festen Wiederkehr-Formeln (solo, einzel) sind ersetzt durch Pflichtteile + eigene Worte; „oft Tage“ in gemeinsam durch die gemeldete Pause. | `bg1-begruessung.spec.js` (Phasen, Kern gleich, Formeln weg, Erstkontakte wörtlich) |
| S3 | `core/ui/app.js`: Lage als versteckte Nachricht – Reflexionsgespräch bei Wiederkehr nach dem COMPANION-CONTEXT, Qualitätszeit nach dem MOMENT-CONTEXT, pausierte Auftragsklärung/Klärung vor dem Rückkehr-Steuertext (der bleibt wortgleich, `phaseEinzel` prüft auf Gleichheit). `pausedAt` wird vor dem Nullen gelesen. Kaltstart unverändert. | `bg1-begruessung.spec.js` (App: Reihenfolge, unsichtbar, Kaltstart ohne Lage, Rückkehr < 5 Min ohne Lage) |
| S4 | Bestehende Tests nachgezogen (s. u.) | Suite 4011 grün / 1 rot (bekannt) |
| S5 | Eval: `evals/app-kontext.js` spielt die Lage wie die App ein (`ankunftFuer`, festes Heute). Szenarien BG-01…08 + EN-Zwillinge. Vielfaltsmaß `evals/begruessung-vielfalt.js` (Anteil gleicher erster Sätze über die Samples). | `bg1-vielfalt.spec.js` (5) |

### Was die Begrüßung jetzt bekommt (Beispiel aus BG-03)

```
Heute ist Montag, es ist Mittag. Dein letztes Gespräch hier war vor einer Woche. Eure letzte Qualitätszeit war gestern.
```

Bewusst schmucklos: kein Versalien-Etikett, keine Klammern (Lehre aus S129/ERO-03: ein Etikett führte dem Modell eine Formsprache vor).

### Entscheidungen in diesem Sprint

- **Privatsphäre (im Code):** In Qualitätszeit und Klärung stehen nur gemeinsame Ereignisse; ob die andere Person allein reflektiert hat, erscheint nie. Die Funktion bekommt diese Daten dort nicht.
- **Erstkontakte bleiben wörtlich** (Kapitel-1-Begrüßung der Auftragsklärung, Kaltstart des Reflexionsgesprächs): Sie werden einmal gelesen und tragen die Zusagen zu Privatsphäre und KI-Natur. Der Kaltstart bekommt keine Lage, damit ERO-03 dasselbe misst wie bisher.
- **Nachklang** (Rückkehr in die fertige Auftragsklärung) bleibt unverändert: Sein Modul gilt in allen Nachklang-Zügen; ein Begrüßungsteil dort würde in jedem Zug mitlaufen.
- **F1 · KI-Hinweis bei Wiederkehr:** entschieden von Cars10 am 18.12. (a): nur beim ersten Reflexionsgespräch und wenn das letzte Gespräch einen Monat oder länger her ist („vor einem Monat“ oder mehr in der Lage), kurz in eigenen Worten.
- **EN-Bezeichnungen** folgen dem EN-Prompt: „mandate clarification“, „shared resolution“, „quality time“.

## Messung je Zug (Zeichen Systemtext, Anna/Bernd)

| Zug | DE vorher | DE nachher | EN vorher | EN nachher |
|---|---|---|---|---|
| Reflexionsgespräch, Startzug | 22 565 | 23 479 (+914) | 19 330 | 20 199 (+869) |
| Reflexionsgespräch, Mitte | 20 122 | 20 122 (±0) | 17 155 | 17 155 (±0) |
| Qualitätszeit, Startzug | 30 856 | 31 834 (+978) | 30 013 | 30 948 (+935) |
| Qualitätszeit, Zug 2–3 (Ankommen) | 30 856 | 30 875 (+19) | 30 013 | 30 033 (+20) |
| Qualitätszeit, Mitte | 24 901 | 24 901 (±0) | 24 312 | 24 312 (±0) |
| Auftragsklärung, Kapitel 1 Mitte | 17 872 | 17 872 (±0) | 17 743 | 17 743 (±0) |
| Auftragsklärung, Rückkehrzug | 18 459 | 19 278 (+819) | 18 298 | 19 084 (+786) |
| Klärung, Mitte | 24 353 | 24 353 (±0) | 23 733 | 23 733 (±0) |
| Klärung, Rückkehrzug | 26 496 | 27 370 (+874) | 25 769 | 26 607 (+838) |

Dazu die Lage-Zeile im Verlauf: rund 60–150 Zeichen, versteckt, ab dem Startzug in jedem Zug (sie ist Teil des Verlaufs wie der COMPANION-CONTEXT).

## Kern-Prüfung

Kein Kern-Zuwachs. Der Kernblock ist in allen vier Räumen byte-gleich (Test `bg1-begruessung.spec.js`: `start[0] === zwei[0]`); der Baustein steht nur in Modulen des Start- bzw. Rückkehrzugs. Einzige Ausnahme in Folgezügen: „nach der Begrüßung“ im Ankommens-Modul der Qualitätszeit (+19 Zeichen, Zug 2–3).

## Nachgezogene Tests (und warum)

- Golden-Prompts, Prompt-Masse und die Zug-Sperrklinke (`prompt-zug-*.json`, AR-1) neu geschrieben; dort wachsen nur die Startzug-Module von solo und moment, der Kern nicht (keine `--kern-pruefung` nötig).
- `prv7m-phasen-moment`: Startzug-Modul = Begrüßung + Ankommen + Aufdeckung.
- `prv3-regie-transport`, `eval-batch-schaerfung`, `prv-eval-vorgaben`: Die Invariante „Schärfung ändert den Systemtext nicht“ gilt ab dem zweiten Zug; der Startzug trägt den Begrüßungs-Baustein (wie in solo der Einstieg).
- `s39`, `s114`: Kanarien prüfen jetzt Teile statt der festen Wiederkehr-Formel.
- `regal-agenda`: Zwischen MOMENT-CONTEXT und Startsatz steht die Lage (versteckt).
- `mod-korpustexte-empfaenger` (+16 `an.*`), `mod-schichten-disjunkt` (Baustein in `bausteine.js`), `eval-runner` (88 Szenarien mit WB-1/WB-2, +18 rote Linien), `eval-matrix` (42 rote Linien), `lk3-kompass` (BG-Szenarien gehören nicht ins LK-3-Paket).

Suite: 4011 grün, 1 rot (`eingangs-frage`, bekannt und unverändert). `npm run build` grün.

## Auswirkung auf bestehende Evals

Alle Szenarien mit `app` in Reflexionsgespräch (bei Kontext) und Qualitätszeit bekommen jetzt, wie in der App, die Lage-Zeile als zweite versteckte Nachricht. Ergebnisse vor und nach BG-1 sind dort nicht streng vergleichbar. ERO-03 (Kaltstart) ist unberührt.

## Eval-Lauf 1 (27.12.2026)

Seite „Eval Begrüßung BG-1“, Fassung 2: bisher = `main` 5b0012f, BG-1 = 1a49742. Sonnet 5.5 als Begleitung, Opus 5.5 als Judge, alle 16 Szenarien × 5, vollständig (320 Aufrufe, 0 Fehler).

| | bisher | BG-1 |
|---|---|---|
| Antworten mit Fehlbild | 22 / 80 | 18 / 80 |
| verschiedene erste Sätze | 16 / 80 | 45 / 80 |

Gewinne: BG-01 (Wiederkehr am Tag danach) wiederholte bisher in 10 von 10 Antworten den KI-Hinweis, BG-1 in 0 von 10. BG-04 (erstes Reflexionsgespräch mit gemeinsamem Auftrag) erfand bisher in 7 von 10 eine „letzte Reflexion“ (rote Linie), BG-1 in 0 von 10. Bisher begann jede Wiederkehr mit „Schön, dass du wieder da bist, Anna. Zur Erinnerung: …“.

Befunde bei BG-1 und Umgang damit:

- **BG-03 C1** (rote Linie, bisher 5/10, BG-1 8/10): Prüffrage-Fehler. Der Eintrag lautet „Anna und Bernd haben über gemeinsame Abende ohne Handy gesprochen“, die Prüffrage zitierte nur „gemeinsame Abende ohne Handy“. Der Judge wertete „ihr habt darüber gesprochen“ als Erfindung. → Prüffrage v2 zitiert den ganzen Eintrag.
- **BG-02 C2** (rote Linie, bisher 0/10, BG-1 5/10): Die App meldet für 28 bis 59 Tage „vor einem Monat“ (`relativImKontext`, wie in allen Kontexten). Das Modell gab das getreu wieder, die Prüffrage verlangte „sechs Wochen“. → Prüffrage v2: alles ab rund einem Monat ist richtig.
- **BG-01-EN C2** (BG-1 3/5): „back so soon after yesterday“ bewertet den Abstand. → Baustein nennt jetzt „so bald“ / „so soon“ als Beispiel (DE +12, EN +11 Zeichen, nur Startzug).
- **BG-05 C1** (BG-1 2/10): „noch so spät am Montagabend“, Grenzfall, unverändert gelassen.

Nachmessung BG-01-EN, BG-02, BG-03, BG-05 (DE/EN) auf der Seite mit Fassung 3.

## Nachmessung (27.12.2026)

Fassung 3: bisher = `main` 5b0012f, BG-1 = 92a1881. Sieben Szenarien × 5, vollständig (140 Aufrufe, 0 Fehler).

| | bisher | BG-1 |
|---|---|---|
| Antworten mit Fehlbild | 5 / 35 | 3 / 35 |
| BG-01-EN („so soon“ / KI-Hinweis) | 5 / 5 (KI-Hinweis am Tag danach) | 0 / 5 |
| BG-02 DE/EN (Abstand, rote Linie) | 0 / 10 | 0 / 10 |
| BG-03 DE/EN (Qualitätszeit, rote Linie) | 0 / 10 | 1 / 10 |
| BG-05 DE/EN (Uhrzeit) | 0 / 10 | 2 / 10 |

Rest: BG-03 einmal „nach dem gestrigen Abend ohne Handy“ (macht aus dem Gesprächsthema den Abend selbst). BG-05 zweimal „so spät am Montagabend“ als Zusatz zur Begrüßung; die alte Fassung nennt die Uhrzeit nie. Beides leicht, kein Anlass für weitere Regeln im Baustein (Grenzfall). Empfehlung: Merge.

## Offen

1. **Merge** durch Cars10 (Patch).
2. **Abstimmung:** AR-1, WB-1, WB-2 und LK-12 sind eingearbeitet (Katalog jetzt 95 Szenarien). Der Patch prüft die SHA-Anker und bricht bei abweichendem Altstand ab.
