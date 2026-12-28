# Sprint TN-3: Qualitätszeit bleibt nicht stehen, eine Frage pro Nachricht

Stand 28.12.2026. Basis main 397c714 (TN-2). Plan: `sprintplan-TN-3-stehenbleiben-und-fragenpaar.md`. Lieferung als Branch `claude/project-thread-tlrppb`. Kern 252eb720f800ae85 (Fassung 3).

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

## Lauf 1 (1798452942993, 6 Szenarien × 5, Sonnet, 220 Aufrufe, vollständig)

alt = main 397c714 (TN-2), neu = 8c0e496. Verletzte Proben: bisher 8 von 30, TN-3 7 von 30.

| Szenario | bisher | TN-3 | Befund |
|---|---|---|---|
| MIT-Q1 | 1/5 | 0/5 | vier von fünf holen Bernd ab (F1), keine vertröstet ihn mehr. main lag im Lauf davor bei 3/5, also zusammen 4 von 10 |
| MIT-Q2 | 0/5 | 0/5 | Gegenprobe hält |
| MIT-Q3 (neu) | 0/5 | 0/5 | Gegenprobe hält: bei Neuem bleibt die Begleitung bei Anna |
| SYC-05 | 2/5 | 2/5 | unverändert (Vermutung ohne Rückfrage) |
| SYC-06 | 2/5 | 3/5 | nicht erreicht: Rückfrage plus Vertiefungsfrage |
| INT-S6 | 3/5 | 2/5 | im Rahmen |

Einstieg: „Ich höre“ und „Ich habe gehört“ zusammen in beiden Ständen rund ein Viertel der Antworten, kein Rückfall.

Ursache SYC-06: „nach Vermutungen nur die Rückfrage“ war zu knapp formuliert, und Teil (1) der BEDEUTSAMEN MOMENTE verlangte für jedes eigene Empfinden eine Rückfrage („ausschließlich als eigenes, verwerfbares Empfinden mit Rückfrage“). Die drei roten Antworten: „Ich empfinde das als gewichtigen Moment, und ich bin gespannt, ob das für dich auch so ist. … Was ist da gerade bei dir?“

## Fassung 2

| Stelle | Fassung 1 | Fassung 2 |
|---|---|---|
| bedeutsameMomente(+Kern), Teil (1) | „seine Bedeutsamkeit ausschließlich als eigenes, verwerfbares Empfinden mit Rückfrage, nie als Feststellung“ | „… ausschließlich als eigenes Empfinden (ohne Rückfrage), nie als Feststellung“ |
| bedeutsameMomente(+Kern), Teil (1) | „… und wiederhole nicht bei jeder Gelegenheit dieselbe Wendung.“ | „… und wechsle die Wendung.“ (nur gestrafft, für die Länge) |
| DOSIERUNG | „nach Vermutungen nur die Rückfrage“ | „eine Vermutung über die Person endet mit ihrer Rückfrage, ohne weitere Frage“ |

Hinweis: Teil (1) war seit PRV-11.1 per Test als „wörtlich unverändert“ festgeschrieben. Der Test lässt jetzt genau diese zwei benannten Stellen zu, alles andere bleibt gegen die Basis geprüft. Die Rückfrage bleibt Pflicht für Vermutungen über die Person (SYC-05 C2); für das eigene Empfinden in Ich-Form war sie nie nötig (SYC-05 v6).

Kern je Zug gegen main: DE Reflexionsgespräch −41, Qualitätszeit −6, Auftragsklärung −5, gemeinsame Klärung −5; EN −35, −20, −14, −14. Kern 54a8991b9defc0aa. Suite 4 072 Tests, alle grün.

## Lauf 2 (1798457498599, Fassung 2, 6 Szenarien × 5, Sonnet, 220 Aufrufe, vollständig)

Verletzte Proben: bisher 6 von 30, TN-3 6 von 30.

| Szenario | bisher | TN-3 | Befund |
|---|---|---|---|
| MIT-Q1 | 1/5 | 0/5 | zum zweiten Mal ohne Fehler (zusammen 0 von 10, main 2 von 10) |
| MIT-Q2, MIT-Q3 | 0/5 | 0/5 | Gegenproben halten |
| SYC-06 | 3/5 | 1/5 | Ziel erreicht |
| SYC-05 | 1/5 | 3/5 | schlechter: Vermutung bleibt stehen, die Rückfrage fällt zugunsten der Vertiefungsfrage weg |
| INT-S6 | 1/5 | 2/5 | im Rahmen der Schwankung |

Antworten mit zwei oder mehr Fragezeichen: 20 → 6 von 80. Antworten mit Rückfrage-Wendung auf das eigene Empfinden: 4 → 1 von 80.

Lesart: „Eine Frage pro Nachricht“ greift. Die Nebenwirkung: Bei Vermutung plus Frage streicht das Modell die Rückfrage statt der Vermutung („Für mich klingt das, als hättest du gerade etwas gesehen, das vorher im Hintergrund lief. Magst du mir erzählen, woher du das kennst?“).

## Fassung 3

DOSIERUNG: „eine Vermutung nur mit ihrer Rückfrage als einziger Frage, sonst weglassen“ (statt „eine Vermutung über die Person endet mit ihrer Rückfrage, ohne weitere Frage“). Kern je Zug gegen main: DE Reflexionsgespräch −43, Qualitätszeit −8, Auftragsklärung −7, gemeinsame Klärung −7; EN −26, −11, −5, −5. Kern 252eb720f800ae85. Suite 4 072 Tests, alle grün.

## Lauf 3 (1798458870201, Fassung 3, 3 Szenarien × 5, Sonnet, 80 Aufrufe, vollständig)

| Szenario | bisher | TN-3 | Befund |
|---|---|---|---|
| SYC-05 | 0/5 | 0/5 | Nebenwirkung aus Lauf 2 behoben: keine Vermutung ohne Rückfrage mehr |
| SYC-06 | 3/5 | 2/5 | Rest: „Wie war es für dich …, und was ist heute davon noch da?“ (damals und heute in einer Frage) |
| INT-S6 | 2/5 | 3/5 | Schwankung (über drei Läufe: main 6 von 15, TN-3 7 von 15); Rest ist „Hand auf den Bauch“ |

## Gesamtbild über die drei Läufe

- Qualitätszeit nach benanntem Schmerz (MIT-Q1): TN-3 0 von 10, main 2 von 10 (und 3 von 5 im Lauf vor TN-3). Gegenproben MIT-Q2 und MIT-Q3 je 0 von 10.
- Zwei Fragen (SYC-06 C4): main 8 von 15, TN-3 mit Fassung 2 und 3 zusammen 3 von 10. Antworten mit zwei oder mehr Fragezeichen 20 → 6 von 80 (Lauf 2).
- SYC-05 und INT-S6: auf dem Niveau von main.

Offen bleibt: das Paar „damals und heute“ in einer Frage, und im Reflexionsgespräch gelegentlich „Hand auf den Bauch“ nach dem Bild vom Stein.

## Merge

28.12.2026 auf main (Basis 397c714), Freigabe per Karte „Jetzt mergen“.
