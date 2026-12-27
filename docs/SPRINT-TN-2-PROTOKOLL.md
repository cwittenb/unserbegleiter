# Sprint TN-2: Einstieg ohne Sog zum „Ich höre“, einmal eingrenzen dann Bedürfnis

Stand 27.12.2026. Basis main 46f4ef5 (TN-1). Plan: `sprintplan-TN-2-einstieg-und-koerperfrage.md`. Kern 8e43cd11adc51572.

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

Kern je Zug gegen main 46f4ef5: DE Reflexionsgespräch −22, Qualitätszeit −22, Auftragsklärung −94, gemeinsame Klärung −94; EN −8, −8, −85, −85. Der Kern schrumpft, eine Kern-Prüfung entfällt.

## Prüfung

Suite: 4 030 Tests, rot nur `eingangs-frage` (auf main schon rot); `quota` einmal flatterhaft, im Einzellauf grün. Build ok.

## Nicht gebaut

Der Hinweis durch die App (Einstieg der letzten Antwort prüfen, Zeile für den Zug) bleibt die zweite Stufe, falls die Prompt-Änderung nicht reicht.

## Läufe (stehen aus, vor dem Merge)

Eval-Seite „Eval Ton TN-1“, alt = main 46f4ef5, neu = dieser Branch: INT-S6, MIT-Q1, TON-S1, SYC-05, SYC-06, KOREG-01, je 5, Sonnet.
Ziele: Einstieg mit „Ich höre / Ich nehme wahr“ in 20 bis 35 % der Antworten (main 49 %), ohne dass „Du sagst“ ebenso einseitig wird; INT-S6 und MIT-Q1 je höchstens 1/5 verletzt; SYC-05, KOREG-01, Dank und „Stimmt das für dich?“ nicht schlechter als main.
