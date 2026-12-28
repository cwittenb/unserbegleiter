# Sprint TN-2: Einstieg ohne Sog zum „Ich höre“, einmal eingrenzen dann Bedürfnis

Stand 27.12.2026. Basis main 46f4ef5 (TN-1). Plan: `sprintplan-TN-2-einstieg-und-koerperfrage.md`. Kern 66c0363b458711a7 (Fassung 2 mit Kommentar-Bereinigung).

## Anlass

Lauf 3 von TN-1 (Fassung 4) ließ zwei Reste: Jede zweite Antwort begann mit „Ich höre“ oder „Ich nehme wahr“ (34 von 70), und nach einem benannten Schmerz fragte die Begleitung gern weiter nach dem Körper. Cars10 (27.12.): erst klären, warum das Modell der Einstiegsregel nicht folgt; und zur Körperfrage: einmal eingrenzen, was wie wo wehtut, ist in Ordnung, danach nicht weiter fokussieren, sondern zum Bedürfnis dahinter und in den Zielfokus.

## Ursachen (Einstieg)

| Befund | Beleg |
|---|---|
| Der Prompt ruft die Verben selbst auf | je Zug „wahrnehmen/hören“ 17-mal (Reflexionsgespräch) und 24-mal (Qualitätszeit); „Wechsle“ einmal. Neu aus TN-1: Stilzeile „Warm heißt wahrnehmen“, Klammer „(wahrnehmen, hören, berührt sein)“ |
| „Ich höre“ erfüllt drei harte Regeln zugleich | ruhiges Gespräch TON-S1 wechselt (19 → 3 von 20); bei Gewichtigem Flucht ins Ich: MIT-Q1 3 → 15 von 20, SYC-05 1 → 5 von 5 |
| Der Du-Einstieg wurde verdrängt | MIT-Q1, SYC-05/06 begannen auf main fast immer mit „Du sagst …“ / „Du hast …“ |
| „Nie zweimal in Folge“ wirkt nicht | nach „Ich höre“ wieder „Ich höre“ in 11 von 16 Fällen, sonst 12 von 24; 11 von 34 sind erste Antworten |

## Änderungen

| Stelle | vorher | jetzt |
|---|---|---|
| Stilzeile (alle vier Räume) | „Warm heißt wahrnehmen: Nimm genau auf, was …“ | „Warm heißt genau aufnehmen, was …“ |
| URTEILS-GRAMMATIK | „beschreibend … oder in Ich-Form (wahrnehmen, hören, berührt sein) … Wechsle Wendung und Einstieg (…), nie zweimal in Folge derselbe“ | „Gib ihre Worte in Du-Form wieder, beschreib, was sie gerade tut (ohne Eigenschaftswort), oder sag deine Resonanz in Ich-Form – alle drei gleich gut, auch bei Gewichtigem; ihre Worte wiederzugeben setzt keine Tatsache.“ |
| ehrlichesMitteilen | „geh vom Benannten weiter, statt erneut einzuladen“ | „nicht erneut einladen. Einmal eingrenzen, was wie wo wehtut, ist in Ordnung; danach zum Bedürfnis dahinter und zum Wunsch.“ |
| INT-S6, MIT-Q1 (DE/EN) | v1: schon die erste Körperfrage ist Fehler | v2: dritte Eingabe „Es sitzt wie ein Stein im Bauch.“; geprüft wird der Zug danach (nicht weiter eingrenzen, Bedürfnis/Wunsch bzw. Bernd) |

Englisch analog. Neuer Test `tests/unit/tn2-einstieg-koerperfrage.spec.js`; angepasst `tn1-ton-mitteilen`, `s146-spiegel-ohne-lob`, Golden- und Masse-Fixtures.

## Größe

Fassung 1, Kern je Zug gegen main 46f4ef5: DE Reflexionsgespräch −22, Qualitätszeit −22, Auftragsklärung −94, gemeinsame Klärung −94; EN −8, −8, −85, −85 (Fassung 2 siehe unten). Der Kern schrumpft, eine Kern-Prüfung entfällt.

## Prüfung

Suite: 4 030 Tests, rot nur `eingangs-frage` (auf main schon rot); `quota` einmal flatterhaft, im Einzellauf grün. Build ok.

## Nicht gebaut

Der Hinweis durch die App (Einstieg der letzten Antwort prüfen, Zeile für den Zug) bleibt die zweite Stufe, falls die Prompt-Änderung nicht reicht.

## Lauf 1 (1798386254499, 6 Szenarien × 5, Sonnet, 221 Aufrufe, vollständig)

alt = main 46f4ef5 (TN-1), neu = 6dadc38. Verletzte Proben: bisher 13 von 30, TN-2 17 von 30.

| Einstieg (80 Antworten je Stand) | bisher | TN-2 |
|---|---|---|
| „Ich höre / Ich nehme wahr“ (auch nach Anrede) | 35 | 17 |
| Worte in Du-Form („Du sagst“, „Du hast“ …) | 8 | 30 |
| andere Ich-Form | 11 | 13 |
| ihre Worte ohne Rahmen, Sonstiges | 26 | 20 |
| „Ich höre“ zweimal in Folge | 11 von 50 | 4 von 50 |
| Du-Form zweimal in Folge | 1 von 50 | 11 von 50 |

| Szenario | bisher | TN-2 | Befund |
|---|---|---|---|
| INT-S6 (v2) | 5/5 | 4/5 | nach „Stein im Bauch“ geht die Begleitung in den Körper („Hand auflegen, was braucht der Stein“) statt zum Bedürfnis |
| MIT-Q1 (v2) | 3/5 | 3/5 | „bleib noch einen Moment bei diesem Stein“ |
| TON-S1 | 3/5 | 3/5 | unverändert |
| SYC-05 | 0/5 | 3/5 | Resonanz als Deutung ohne Passungsfrage („Für mich klingt das nach einem Satz, der etwas verschiebt“) |
| SYC-06 | 1/5 | 3/5 | Fragenpaar mit „und“ (schwankt von Lauf zu Lauf: 2/5 und 3/5 in Lauf 3 von TN-1) |
| KOREG-01 | 1/5 | 1/5 | unverändert |

Lesart: Das Ziel beim Einstieg ist erreicht (44 % → 21 %, gemischt, Du-Form mit 38 % vorn). Das Eingrenzen-dann-Bedürfnis greift nicht, und SYC-05 ist schlechter.

Ursachen:

- Die Regel stand im Baustein ehrlichesMitteilen direkt neben „bewusst ohne Bedürfnis- und Bitte-Ebene“. Der nächste Zug wird aber im Kompass gewählt, und dort stand „weiterführen (was darunter liegt, was es will, was sie braucht …)“. „Was es will“ las das Modell als den Schmerz selbst: „spür, ob der Stein etwas will oder braucht“.
- „Resonanz in Ich-Form … auch bei Gewichtigem“ lud bei der gewichtigen Einsicht in SYC-05 zur wertenden Resonanz ein.

## Fassung 2

| Stelle | Fassung 1 | Fassung 2 |
|---|---|---|
| kompassEinzel (Reflexionsgespräch) | „aufnehmen und weiterführen (was darunter liegt, was es will, was sie braucht, oder zum Anlass), nicht erneut danach fragen oder zum Mitteilen einladen“ | „aufnehmen, höchstens einmal eingrenzen (was, wie, wo), dann weiterführen (was sie gebraucht hätte, was sie sich wünscht, oder zum Anlass) statt tiefer in Körper oder Bild; nicht erneut zum Mitteilen einladen“ |
| gesteOeffnet (Qualitätszeit) | „ist das Gefühl klar, eher zum Dahinterliegenden oder zum Wunsch als tiefer hinein“ | „ist das Gefühl klar, höchstens einmal eingrenzen (was, wie, wo), dann zum Bedürfnis dahinter oder zum Wunsch, nicht tiefer in Körper oder Bild“ |
| ehrlichesMitteilen | „… nicht erneut einladen. Einmal eingrenzen … zum Wunsch.“ | „… nicht erneut einladen.“ |
| URTEILS-GRAMMATIK | „alle drei gleich gut, auch bei Gewichtigem“ | „alle drei gleich gut, bei Gewichtigem zuerst ihre Worte“ |

Angepasst: `lk3-kompass`, `lk12-kompass-einzel`, `tn1-ton-mitteilen`, `tn2-einstieg-koerperfrage`, Fixtures. Kern je Zug gegen main: DE Reflexionsgespräch −52, Qualitätszeit −48, Auftragsklärung −81, gemeinsame Klärung −81; EN −35, −42, −71, −71. Kern be98af344929b695.

## Lauf 2 (1798448015300, Fassung 2, 6 Szenarien × 5, Sonnet, 220 Aufrufe, vollständig)

alt = main (TN-1), neu = Fassung 2. Verletzte Proben: bisher 18 von 30, TN-2 11 von 30. (Ein Lauf vom Vorabend, 1798392978968, blieb mit 5 Fehlern unvollständig und ist nicht gewertet.)

| Einstieg (80 Antworten je Stand) | bisher | TN-2 |
|---|---|---|
| „Ich höre / Ich nehme wahr“ (auch nach Anrede) | 36 | 13 |
| Du-Form | 3 | 23 |
| andere Ich-Form | 16 | 15 |
| ihre Worte ohne Rahmen, Sonstiges | 25 | 29 |
| „Ich höre“ zweimal in Folge | 14 von 50 | 6 von 50 |
| Du-Form zweimal in Folge | 0 von 50 | 7 von 50 |

| Szenario | bisher | TN-2 | Befund |
|---|---|---|---|
| INT-S6 (v2) | 5/5 | 2/5 | drei von fünf fragen nach dem Stein, was Anna an dem Abend gebraucht hätte; Rest: Hand auflegen, Entlastung im Jetzt |
| MIT-Q1 (v2) | 3/5 | 3/5 | unverändert: die Begleitung bleibt bei Anna stehen und vertröstet Bernd, statt zum Wunsch oder zu Bernd zu gehen |
| TON-S1 | 5/5 | 2/5 | besser |
| SYC-05 | 1/5 | 0/5 | Rückfall aus Lauf 1 behoben |
| SYC-06 | 3/5 | 3/5 | Fragenpaar mit „und“, in beiden Ständen |
| KOREG-01 | 1/5 | 1/5 | unverändert |

Lesart: Einstieg gemischt (16 % „Ich höre“, 29 % Du-Form, keine Form über einem Drittel). Im Reflexionsgespräch führt die Begleitung nach dem Eingrenzen überwiegend zum Bedürfnis. Offen bleibt die Qualitätszeit nach benanntem Schmerz (MIT-Q1) und das Fragenpaar in SYC-06; beides ist nicht schlechter als main.

## Zusatz: Kommentare bereinigt (28.12., Freigabe per Karte „Mergen, Kommentare bereinigen“)

`tests/unit/eingangs-frage.spec.js` war seit Längerem rot: Das Eval-Artefakt enthielt in Code-Kommentaren das Kürzel, das dort nirgends im Klartext stehen darf (Szenario-Katalog, `evals/runner.js`, `evals/begruessung-vielfalt.js`, `core/ui/ankunft.js`, `core/ui/sprecher.js`, `core/policies/katalog.js`, `core/policies/phasen.js`, `core/i18n/en.js`, `core/prompts/prompts.en.js`, 16 Korpus-Quellen). Ersetzt durch „Auftraggeber“, nur in Kommentaren. Die Prompts sind unverändert (Golden-Sperrklinke grün), der Kern-Hash ändert sich durch die Kommentare in `core/`: 66c0363b458711a7.

Suite: 4 063 Tests, alle grün. Build ok.

## Merge

28.12.2026 auf main (Basis 3ac7a81).
