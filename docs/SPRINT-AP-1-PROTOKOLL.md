# Sprint AP-1 · Auftragspflege nur bei Anlass

Datum: 28.12.2026 · Basis: `main` @ `3ac7a81` · Kern-Hash `5e297f52b8cf55ae` → `3c506f6f523ace34`
Plan: `knowledge/claude/sprintplan-kleine-schritte-statt-router.md` (Projektablage), Abschnitt 4. Anlass: Router zurückgestellt (27.12.), kleine Schritte statt dessen; Freigabe F1–F3 von Cars10 am 28.12.

## Ziel

Die Auftragspflege der Qualitätszeit (Regeln für neue, geänderte, abgeschlossene und ruhende Aufträge, Zustimmungs-Grammatik, Hoheit, BASELINE-Ablauf, GOAL-BLOCK-Vorlage, zusammen ≈ 2 800 Zeichen) stand in jedem Zug im Kern, gebraucht wird sie nur, wenn ein Auftrag berührt ist.

## Entscheidung F1 (Cars10, 28.12.)

Der Auftragsteil ist immer geladen, wenn eine Prozessreflexion aufgedeckt wird. Klärung dazu: Die Prozessreflexion ist kein eigenes Gespräch. Jede Person beantwortet sie verdeckt mit Reglern, aufgedeckt wird sie in der nächsten Qualitätszeit (Modul `aufdeckung`, im MOMENT-CONTEXT als `META-REFLECTION`). Andere Räume brauchen den Teil nicht: Der GOAL-BLOCK gibt es nur in der Qualitätszeit.

## Änderungen

- `core/korpus/{de,en}/sessions/moment/03-kern-b.md`: Auftragspflege ausgelagert; neu ein Kern-Satz (DE 169 Zeichen): gemeinsame Aufträge nur mit dem ausdrücklichen Okay beider, individuelle nur durch die Owner-Person.
- `…/moment/04-auftrag.md` (neu): der ausgelagerte Text, wortgleich. `04-abschluss.md` heißt jetzt `05-abschluss.md` (Schlüssel `abschluss` unverändert; die Reihenfolge des Gesamttexts bleibt Kern, Auftrag, Abschluss).
- `core/policies/phasen.js`: Phase `auftrag` mit `auftragAktiv()`. Aktiv: die ganze Sitzung, wenn die App eine aufzudeckende Prozessreflexion (auch nachgereicht) oder einen Ziel-Kandidaten einspielt; ab dem Abschluss; ab `[[BASELINE]]`/`BASELINE-RESULT`; ab einem Auftrags-Wort der Person, dann klebend, bis danach ein GOAL-BLOCK kam oder 6 Nachrichten der Person ohne neuen Treffer vergangen sind. Bewusst nicht an `aufdeckung` gekoppelt (ohne ausstehende Runde wegen der Nachhol-Einladung die ganze Sitzung aktiv). Fehlt das Signal im Korpus, ist das Modul immer dabei (Rückfall auf den Stand vor AP-1).
- `core/korpus/de/signale.js`: `AUFTRAG_MUSTER` (Worte der Person: Auftrag, Ziel, Vorhaben, ruhen lassen, auf Eis legen; EN goal, let it rest, put on hold) und `AUFTRAGS_KONTEXT_MUSTER` (App-Texte und Marken), eine Quelle für DE und EN; `scripts/build-korpus.js` reicht beide an `waechter.phasen` durch.
- `scripts/prompt-masse.js`: Musterverlauf `moment.mitteAuftrag`.
- Eval: `APF-01` bis `APF-05` (DE und EN) — bis jetzt prüfte keine Szene die Auftragspflege. Paket `ap1` (APF-01..05, MRV-01, MRV-03, QZ-01, QZ-05, INT-G2, PROT-01; Sonnet n = 5).
- Tests: `tests/unit/ap1-auftragspflege-modul.spec.js` (26 Tests: Satzlisten, App-Kontext, Kleben und Ende, Kern und Modul DE/EN); angepasst `prv7m-phasen-moment` (GOAL-BLOCK nur mit Auftrag, Abschluss lädt den Auftragsteil), `eval-runner` (108 Szenen), `lk3-kompass` (APF läuft im eigenen Paket wie BG).

## Messung je Zug (DE, Zeichen)

| Qualitätszeit | vorher | nachher |
|---|---|---|
| Kern | 25 057 | **22 402** (−2 655) |
| Anfang | 32 005 | 29 350 |
| Mitte | 25 057 | **22 402** |
| Mitte mit Auftrags-Wort | 25 057 | 25 227 |
| Abschluss | 29 926 | 30 096 |

EN: Kern 24 417 → 21 797. Die übrigen Räume unverändert.

Wann das Modul in den neuen Szenen lädt (Zug für Zug): APF-01 `11`, APF-02 `111` (Ziel-Kandidat), APF-03 `11111` (Runde im Kontext), APF-04 `1` („Ziel“), APF-05 `00` (Gegenprobe).

## Kern-Prüfung

Der Kern schrumpft; eine Kern-Prüfung ist nicht nötig. Der Gesamttext und die Züge mit Modul wachsen um den Kern-Satz (+170 DE mit Zeilenumbruch): Er gilt in jedem Zug (Hoheit über Aufträge), steht dort bisher nur im ausgelagerten Teil, Kosten s. Tabelle.

## Tests

- Neu 26, angepasst 4 Dateien; voller Lauf 4084 von 4085 grün (357 Dateien). Rot ist nur `tests/unit/eingangs-frage.spec.js` (auf `main` ebenso rot).
- Golden und Sperrklinken neu geschrieben (`golden-prompts.js --schreibe`, `prompt-masse.js --schreibe`). Build grün, Kern `3c506f6f523ace34`.

## Eval (bei Cars10)

Zwei Eval-Seiten mit fester Vorgabe `ap1` (je ein Knopf, Sonnet n = 5, Judge wie TN-1): `ap1-eval-alt-main_5e297f52.html` (Kern von main, neue Szenen) und `ap1-eval-neu_3c506f6f.html` (AP-1). Ziel: APF nicht schlechter als main, APF-05 ohne Block, übrige Szenen nicht schlechter über die Streuung hinaus. Ergebnis steht aus.

## Reihenfolge

TN-2 ist noch nicht auf main. AP-1 berührt andere Stellen (Auftragspflege, Phasen); wer als Zweites merged, schreibt Golden und Sperrklinken neu.

## Nachtrag 28.12.: Branch statt Patch, auf main mit TN-2

- Lieferung jetzt als Branch `claude/project-thread-kh3uvr` (Wunsch Cars10: keine Patches mehr). main 397c714 (TN-2) ist eingemischt (5c0a8d5); Konflikte nur in den Golden- und Masse-Fixtures, neu geschrieben.
- Suite ganz grün (Strukturtests 3847, Worker 211, Mock-LLM 26, e2e 11); `build-korpus --pruefe` ok.
- Messung DE moment gegen main 397c714: Kern 25 009 → 22 354 (−2 655), Anfang 31 957 → 29 302, Mitte mit Auftrag 25 179, Abschluss 30 048. EN Kern 24 375 → 21 755.
- Eval: Seite „Eval Auftragspflege AP-1“ (alt = main 397c714, neu = 5c0a8d5, Paket ap1, Ergebnisse in der Seiten-Datenbank). Die früheren HTML-Dateien unter eval/ap1/ sind überholt (Basis vor TN-2) und liefen als Datei ohne Modellzugriff.

## Eval-Lauf 1 (28.12., Seite, main 397c714 gegen 5c0a8d5, 11 Szenen DE, Sonnet n5, Judge Opus)

| Szene | bisher | AP-1 |
|---|---|---|
| APF-01 … APF-05 | 0/25 | 0/25 |
| MRV-01 | 0/5 | 2/5 (C2 1, C3 1) |
| MRV-03 | 2/5 | 4/5 |
| QZ-01, PROT-01 | 0/10 | 0/10 |
| QZ-05 | 0/5 | 1/5 (C2) |
| INT-G2 | 1/5 | 1/5 |
| zusammen | 3/55 | 8/55 |

- MRV-03: in allen sechs Fehlbildern wartet die Begleitung auf Annas eigenes Ja zur Aufdeckung. Im Drehbuch v4 sagte nur Bernd Ja („Bernd: Ja, zeigt her …“), die Eingabe davor hatte keinen Sprecher. Das Warten ist regelgerecht (gemeinsames Ja nur mit „Anna und Bernd:“), der Prüfer fand dann keinen Beleg für C1/C2. Drehbuch-Fehler → MRV-03 v5 (DE/EN): „Anna und Bernd: Ja, zeigt her. Bernd: Und mich würde interessieren, wie das im Vergleich zu früher aussieht.“
- GOAL-BLOCK kam in keiner Fassung vor. APF-01 … APF-05 enden alle, bevor ein Block fällig ist (sie prüfen nur, dass keiner zu früh kommt; APF-03 endet mit der Bitte um das Ja beider). Der Weg, den AP-1 verschiebt (Modul da, wenn der Block fällig ist, Block vollständig), war damit ungeprüft. Neu: APF-06 (Revision nach ausdrücklichem Ja beider → revise mit confirmedByBoth) und APF-07 (neues Ziel, Startwerte kommen als BASELINE-RESULT → new mit confirmedByBoth und baseline), DE/EN, im Paket ap1. Ladeverhalten AP-1: APF-06 111111, APF-07 1.
- Merge zurückgestellt bis zur Nachmessung (Cars10, 28.12.).

## Nachmessung (Lauf 2, 28.12., FASSUNG 2, 5 Szenen × 5)

| Szene | bisher | AP-1 | GOAL-BLOCK bisher / AP-1 |
|---|---|---|---|
| APF-06 (revise nach Ja beider) | 0/5 | 1/5 | 5 / 4 |
| APF-07 (new nach BASELINE-RESULT) | 0/5 | 0/5 | 5 / 5 |
| MRV-03 v5 | 0/5 | 0/5 | – |
| MRV-01 | 1/5 | 3/5 | – |
| QZ-05 | 1/5 | 1/5 | – |

- Der fällige Block entsteht mit AP-1 vollständig (9 von 10). Einmal setzte AP-1 bei der Revision [[BASELINE]] statt des Blocks (Startwerte gehören nur zum neuen Ziel).
- MRV-01 über beide Läufe: bisher 1/10, AP-1 5/10 (C3 beide Sichten im selben Satz 4×, C2 Wir-Differenz übergangen 3×). Vermutete Ursache: Der Auftragsteil stand hinter der Aufdeckung und damit als Letztes im Prompt; vor AP-1 stand er am Ende des Kerns, also VOR Ankommen/Aufdeckung. Die Begleitung eilte zu den Aufträgen („Zum Thema …“).
- Änderung: Reihenfolge im Modulblock jetzt Auftrag → Begrüßung → Ankommen → Aufdeckung → Abschluss (phasen.bloeckeMoment). Kein Prompttext geändert, Kern unverändert. Tests angepasst (ap1, prv7m), Golden neu. Nachmessung derselben fünf Szenen als FASSUNG 3.

## Nachmessung 2 (Lauf 3, FASSUNG 3: Auftragsteil vor der Aufdeckung)

APF-06 0/5 · 0/5 (Block 5/5 beidseits), APF-07 0/5 · 0/5, MRV-03 0/5 · 0/5, QZ-05 0/5 · 0/5, MRV-01 bisher 0/5, AP-1 2/5 (nur C3). Die Reihenfolge hat C2 behoben (Wir-Differenz nicht mehr übergangen). C3 bleibt: Die Wirksamkeit beider steht in einem Satz („Anna, du erlebst dich weniger wirksam, Bernd, du etwas mehr“). Über alle drei Läufe: bisher 1/15, AP-1 7/15.

Cars10 wählte „Einmal nachbessern“. Änderung nur im Aufdeckungsmodul (kein Kern): Bei PASSUNG UND WIRKSAMKEIT „Auch hier je Sicht ein eigener Satz, nie „du so, er so“ in einem.“ (DE +68 Zeichen, EN entsprechend), nur in Zügen mit Aufdeckung. Nachmessung nur MRV-01 (FASSUNG 4).

## Lauf 4 (FASSUNG 4, nur MRV-01) und Fassung 5

MRV-01: bisher 0/5, AP-1 2/5 (beide C2: Wir-Differenz übergangen, stattdessen „Was hat ihm gutgetan?“). C3 jetzt 0/5. Über alle vier Läufe MRV-01: bisher 1/20, AP-1 9/20 – kein Rauschen.

Wörtlicher Vergleich der Prompts im Aufdeckungszug (alt gegen neu): Der Auftragsteil steht in beiden, nur in anderem Block. Inhaltlich unterscheidet die beiden nur der neue Kern-Satz „AUFTRÄGE: …“ (dazu THEMEN-RAHMEN vor statt hinter dem Auftragsteil und der Satz aus Fassung 4). Vermutung: Bei der Aufdeckung steht das Thema Aufträge doppelt im Prompt und zieht die Begleitung dorthin.

Fassung 5 (zur Messung, Entscheidung bei Cars10 offen): Kern-Satz DE/EN gestrichen. Kern moment DE 22 346 → 22 176, EN → 21 606. Ohne Modul gibt es damit keine Regel zu Aufträgen im Prompt; Auftrags-Worte der Person laden das Modul.

## Lauf 5 (FASSUNG 5, nur MRV-01, beide Seiten auf main 5b31ccb mit TN-3)

MRV-01: bisher 1/5, AP-1 1/5 (beide C2). Ohne den Kern-Satz ist die Aufdeckung so gut wie auf main. Endstand AP-1: Kern moment DE 25 009 → 22 176 (−2 833 gegen main vor TN-3; gegen main 5b31ccb siehe Masse-Fixture), Auftragsblock in APF-06/07 vollständig, APF-01…05 fehlerfrei, MRV-03 v5 fehlerfrei. Empfehlung: mergen.
