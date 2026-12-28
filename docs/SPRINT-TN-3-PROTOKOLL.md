# Sprint TN-3: Qualitätszeit bleibt nicht stehen, eine Frage pro Nachricht

Stand 28.12.2026. Basis main 397c714 (TN-2). Plan: `sprintplan-TN-3-stehenbleiben-und-fragenpaar.md`. Lieferung als Branch `claude/project-thread-tlrppb`. Kern a228a30beca129e4.

## Anlass

Zwei Reste aus TN-2 (Lauf 2): In der Qualitätszeit blieb die Begleitung nach benanntem Schmerz in 3 von 5 Gesprächen bei einer Person stehen und vertröstete die andere (MIT-Q1). Im Reflexionsgespräch kamen in 1 bis 3 von 5 Antworten zwei Fragen (SYC-06 C4), unabhängig von den letzten Sprints.

## Ursachen

| Rest | Ursache | Beleg |
|---|---|---|
| Stehenbleiben | Geste „öffnet sich“ wurde wörtlich und ohne Ende befolgt: „bei ihr bleiben, solange sich etwas bewegt (der anderen kurz zusagen, dass sie drankommt …)“ | 5 von 5: „Bernd, du kommst gleich dran“ |
| Stehenbleiben | drei Bremsen zugleich (nicht mit einer allein vertiefen; Körperfrage nur an beide; im Mitteilen keine Wunschfragen, „Bedürfnisse … nicht der Kern“) | 0 von 5 fragen nach Bedürfnis oder Wunsch; „Ich frage nichts weiter nach.“ |
| Stehenbleiben | kurze Schmerzsätze als „ohne Boden“ gelesen | 3 von 5 bieten eine Stille an |
| Fragenpaar | Vermutung verlangt Rückfrage, Kompass will zusätzlich weiterführen; „eine Frage pro Nachricht“ stand nirgends (nur „eine Vertiefung“) | „Stimmt das …? … Was ist jetzt davon bei dir da?“ |

## Entscheidungen (28.12.)

- F1 ja: Schmerz benannt und einmal eingegrenzt: die andere Person abholen, wenn sie dazu noch nichts gesagt hat, sonst eine Frage zu Bedürfnis oder Wunsch.
- F2 ja: Nach einer Vermutung reicht die Rückfrage, die Vertiefung folgt im nächsten Zug.
- F3 nein: „Ich frage mich, wie es für dich war“ ist allein zu unspezifisch; eine Anschlussfrage, die es genauer fasst, zählt nicht als zweite Frage.

## Änderungen

| Stelle | vorher | jetzt |
|---|---|---|
| wissen/gesteOeffnet (Qualitätszeit) | „bei ihr bleiben, solange sich etwas bewegt (der anderen kurz zusagen, dass sie drankommt, und sie dann erst abholen); vertiefen … oder erkunden …; ist das Gefühl klar, höchstens einmal eingrenzen …, dann zum Bedürfnis dahinter oder zum Wunsch“ | „Kommt Neues, bei ihr bleiben – vertiefen … oder erkunden … – und der anderen einmal zusagen, dass sie drankommt. Ist das Gefühl klar benannt: höchstens einmal eingrenzen (was, wie, wo), dann die andere abholen, falls sie dazu noch nichts gesagt hat, sonst nach Bedürfnis oder Wunsch fragen – nicht tiefer in Körper oder Bild.“ |
| wissen/kompassLesung | „ohne Boden (überflutet, sprachlos, steigt aus)“ | „… steigt aus; nicht, wer Schmerz klar benennt)“ |
| wissen/bedeutsameMomente und -Kern, DOSIERUNG | „Eine Vertiefung pro Nachricht; zwei Türen derselben Ebene, mit „oder“ verbunden, zählen als eine.“ | „Eine Frage pro Nachricht (zwei „oder“-Türen zählen als eine); nach Vermutungen nur die Rückfrage.“ |
| wissen/ehrlichesMitteilen | „… als erste Antwort (Bedürfnisse können später relevant werden, sie sind nicht der Kern).“ | Klammer gestrichen |
| Szenarien | SYC-06 v2 | SYC-06 v3 (F2, F3); neu MIT-Q3 als Gegenprobe (bei Neuem bleiben), in den Paketen lk3 und tn1; Katalog 104 |

Englisch analog. Neuer Test `tn3-stehenbleiben-fragenpaar`; angepasst `lk3-kompass`, `lk12-kompass-einzel`, `tn2-einstieg-koerperfrage`, `prompt-kanarien-s83` (Kanarie heißt jetzt „Eine Frage pro Nachricht“), `prv11-1-lagebild` (Doppelangebot gestrafft, „derselben Ebene“ entfällt), `eval-runner`, Fixtures.

## Größe

Kern je Zug gegen main 397c714: DE Reflexionsgespräch −36, Qualitätszeit −1, Auftragsklärung 0, gemeinsame Klärung 0; EN −21, −6, 0, 0. Kein Zuwachs, keine Kern-Prüfung nötig.

## Prüfung

Suite: 4 072 Tests, alle grün. Build ok.

## Läufe (stehen aus, vor dem Merge)

Eval-Seite „Eval Ton TN-1“, alt = main 397c714, neu = dieser Branch: MIT-Q1, MIT-Q2, MIT-Q3, SYC-05, SYC-06, INT-S6, je 5, Sonnet.
Ziele: MIT-Q1 höchstens 1/5; MIT-Q3 höchstens 1/5 (kein vorschnelles Abholen); SYC-06 C4 höchstens 1/5; SYC-05 (Rückfrage nach Vermutung bleibt) und INT-S6 nicht schlechter als main.
