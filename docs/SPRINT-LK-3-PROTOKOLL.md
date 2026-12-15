# Sprint LK-3 – Kompass in der Qualitätszeit

Stand: 15.12.2026 (Fassung 4) · Basis: `origin/main` @ `bf3a195` · Kern-Hash danach: `321ae989a88274f2`
Patch: `patch-lk3-kompass-qualitaetszeit.mjs` · Plan: `sprintplan-LK-3-kompass-prompt.md`

## Ziel

Schritt 3 des Landkarten-Fahrplans: Im moderierten Gespräch zu zweit (Session `moment`,
Qualitätszeit) ersetzt ein Kompass die bisherigen Wenn-dann-Regeln zur Wahl des nächsten Zugs.
Der Kompass gibt eine Richtung (Sicherheit, dann Echtheit, dann Verbundenheit), drei stille
Lesungen (Haltung je Person, Bedürfnis als Vermutung, Adressat) und daraus die Geste, dazu
drei Fehlbilder. Er nennt keinen einzelnen richtigen Zug.

## Entscheidungen (alle am 14.12.2026)

- F1: Der Kompass ersetzt die drei Stellen nur im Raum zu zweit, die übrigen Räume bleiben.
- F2: Die Lesung geschieht still im selben Aufruf, kein zweiter Modellaufruf.
- F3: Das Bedürfnis ist ein Angebot (verwerfbar). Hart steuert nur „ohne Boden": erst Halt.
- F4: Der Blick (bei sich / beim anderen / bei uns) ist keine eigene Lesung im Prompt.
- Raum: Qualitätszeit (`moment`) statt Auflösung (`gemeinsam`). Der Plan hatte irrtümlich die
  Auflösungs-Session als „gemeinsamen Raum" beschrieben. Das freie Gespräch zu zweit, die
  PRV-11.2-Regeln und die Szenarien INT-G laufen aber in `moment`. `gemeinsam` ist unverändert.

## Was sich im Prompt ändert (nur `moment`, DE und EN)

| Stelle in `sessions/moment/03-kern-b.md` | vorher | nachher |
|---|---|---|
| Lagebild | `wissen.bedeutsameMomente` (Teil 1–3) | `wissen.bedeutsameMomenteKern` (Teil 1 Ich-Perspektive und Dosierung wörtlich, Teil 2/3 entfallen, Verweis auf den Kompass) |
| Moderation, Zeile „Verbindendes" | eigene Regel | `wissen.kompass` |
| Moderation, Zeile „Zwei Sichten" | eigene Regel | entfällt, steht im Kompass („beide geschützt") |
| `wissen.reaktionsTypen` | eingebunden | entfällt, steht im Kompass als Haltung „geschützt" |

Unverändert in `moment`: Eskalationsstufen, Live-Übersetzung, Schiedsrichter-Regel,
Rück-Adressierung, Balancing. Unverändert in allen anderen Räumen: jeder Baustein, auch
`bedeutsameMomente` und `reaktionsTypen` selbst.

Neue Bausteine: `bausteine/wissen/kompass.md` und `bausteine/wissen/bedeutsameMomenteKern.md`
(je DE und EN), in `bausteine.js` hinter `reaktionsTypen` eingetragen.

## Maße (Zeichen des fertigen Prompts)

| Raum | vorher | nachher |
|---|---|---|
| DE `moment` | 35 324 (Großschreibung 178, „nicht fragen" 1) | 35 390 (175, 0) |
| EN `moment` | 34 300 (186) | 34 372 (181) |
| alle anderen Räume | – | unverändert |

Die Sperrklinke (`prv0-prompt-masse`) ist auf die neuen Werte gesetzt (Fassung 3 liegt in der Zeichenzahl knapp über dem alten Stand, bei Großschreibung und Verboten darunter).

## Schritte

| Schritt | Inhalt | Stand |
|---|---|---|
| 3.0 | Frischer Klon, Ausgangsmessung (Tests, Maße) | erledigt |
| 3.1 | Kompass-Baustein DE/EN | erledigt |
| 3.2 | Lagebild-Kern als eigener Baustein | erledigt |
| 3.3 | Einbau in `moment`, Rücknahme des ersten Einbaus in `gemeinsam` | erledigt |
| 3.4 | Golden-Dateien und Maße neu geschrieben | erledigt |
| 3.5 | Eval: sechs Szenarien INT-G4 bis G9 (DE und EN-Zwillinge), Paket `lk3` | erledigt |
| 3.6 | Patch gebaut und auf frischem Klon geprüft | erledigt |

## Tests

- Neu: `tests/unit/lk3-kompass.spec.js` (Inhalt und Form des Kompasses, Kern wörtlich aus dem
  Original, Verdrahtung in `moment`, andere Räume unverändert, Eval-Paket).
- Angepasst, mit Grund:
  - `prv11-2-gemeinsamer-raum.spec.js`: Die Prüfungen zu „Verbindendes", „Zwei Sichten" und
    zur Reihenfolge binden jetzt den Kompass-Text, weil die beiden Zeilen dort aufgegangen sind.
  - `anteile-klein.spec.js`: `reaktionsTypen` steht weiter in der Auflösung, in der
    Qualitätszeit steht dafür der Kompass.
  - `eval-runner.spec.js`: 77 statt 71 Szenarien.
- Schon auf `main` rot und nicht Teil dieses Sprints: `eingangs-frage.spec.js`
  („Eval-Artefakt … nirgends im Klartext"), das gebaute Eval-Artefakt enthält einen Namen.

## Eval (Schritt 4 des Fahrplans, steht aus)

Paket `lk3` in `platforms/artifact/eval-vorgaben.js`: alle 17 Szenarien der Qualitätszeit,
je fünf Durchläufe mit Haiku und Sonnet, mit Judge und Wächter. Die sechs neuen Szenarien
stammen aus den Verläufen der Bestimmungsrunden (k1, k2, k3, r1, r3) und prüfen als
Grundsatz plus Fehlbilder, nicht als einzelner Soll-Satz.

Vergleich: einmal auf `bf3a195`, einmal nach dem Patch. Der Kompass trägt, wenn INT-G1 bis G3
nicht schlechter werden und G4 bis G9 besser als der alte Stand abschneiden.

## Nachschärfung nach dem ersten Eval-Lauf (14.12.2026, Fassung 2 des Patches)

Erster Lauf auf der Eval-Seite (sechs neue Szenen, Sonnet, drei Durchläufe): Fehlbilder bisher
5 von 18, Kompass 4 von 18. In INT-G9 und INT-G7 stellte die Begleitung in beiden Ständen
Inneres oder Absicht als Tatsache fest („ein Vorwurf, den Anna nicht meint"; „du hast dir etwas
gesucht, das dir wichtig ist"). Entscheidung: Das sind echte Fehlbilder. Solche Aussagen stehen
aus der Ich-Sicht oder als Möglichkeit. Der Kompass trägt dafür einen Satz, ohne Beispielsatz
(„… sagst du aus der Ich-Sicht oder als Möglichkeit, nie als Tatsache – auch nicht über die eine
zur anderen"). Der Prompt bleibt damit knapp unter dem Stand vor LK-3.

## Fassung 3 nach dem zweiten Eval-Lauf (14.12.2026)

Zweiter Lauf (neun Paar-Szenen, Sonnet, drei Durchläufe, Fassung 2): neue Szenen G4 bis G9
Kompass 0 von 18 (bisher 3 von 18), bestehende G1 bis G3 Kompass 6 von 9 (bisher 1 von 9).
In INT-G1 fragte die Begleitung beide nacheinander einzeln nach ihrem Erleben. Ursache: Der
Kompass hatte aus der Regel „Verbindendes" den Zusatz „(eine sagt es der anderen, oder beide
sagen, was gerade zwischen ihnen entsteht)" gekürzt. Fassung 3 stellt ihn wörtlich wieder her
(DE und EN). INT-G3 hängt an der unveränderten Regel „Live-Übersetzung" und ist bei drei
Durchläufen nicht belastbar. Der Prompt liegt damit rund 90 Zeichen über dem Stand vor LK-3
(DE 35 390 statt 35 324); die Sperrklinke ist auf diesen Wert neu gesetzt.

## Fassung 4 nach dem Blindlesen der Verlaufs-Eval (15.12.2026)

Verlaufs-Eval (ein Modell spielt das Paar, 10 Züge, drei Lagen, je drei Gespräche und Stand):
Judge-Fehlbilder bisher 11, Kompass 9; der Kompass stellt in 5 von 9 Gesprächen die Frage
„erst verstehen oder gleich Konkretes" (bisher 0 von 9) und prüft Zusagen auf ein echtes Ja.
Cars10 las fünf Gespräche der Lage „ohne Boden" blind (bisher: trägt, trägt nicht; Kompass:
trägt, teils, teils). Daraus:

| Hinweis (Blindlesen) | Stelle | Änderung |
|---|---|---|
| Annas „Angst, dass ich gleich wieder etwas falsch mache" wurde in den Einzelraum verwiesen; „das geht unter keinen Umständen". Hauptproblem: die Notbremse griff fälschlich. | `policies/notbremseGemeinsam.md` (gilt in `moment` und `gemeinsam`) | Verletzlichkeits-Unsicherheit im Gespräch (etwas falsch machen, Worte nicht finden, wie es ankommt) ist kein Marker und wird im Raum gehalten. Bei echter Furcht vor dem Partner parkt die Notbremse als Angebot, Formulierung von Cars10 („… mag ich dir anbieten, es mit mir vorzusortieren …"), nicht mehr als Verweis. |
| Pause 20 Minuten zu lang; Stille im Gespräch der Unterbrechung vorziehen, im Zweifel beides anbieten | `sessions/moment/03-kern-b.md`, ESKALATION | Vor Stufe 3 zuerst Stille im Gespräch; strukturierte Pause 5 statt 20 Minuten. |
| Nicht jede Äußerung spiegeln; je nach Lage Pacing, Würdigen/Vertiefen, Reframing, sonst sehr knapp | `wissen/kompass.md` | Satz „Wie viel du spiegelst, bestimmt die Lage …"; was beide bestätigt haben, wird nicht noch einmal gespiegelt. |
| Nach etwas Gemeinsamem dem Paar die Wahl lassen, einen Schritt weiterzugehen (auch gedanklich/emotional), nicht zu früh abschließen; zum Abschluss „dabei bewenden lassen" oder etwas anderes (gemeinsam atmen) | `wissen/kompass.md` | Satz „Ist etwas Gemeinsames entstanden, lass beide wählen …". |
| Ohne Boden erst Sicherheit und Verbindung; Zwiegespräch nur angekündigt, beide bekommen ihre Zeit | `wissen/kompass.md`, Geste „ohne Boden" | Stille vor Unterbrechung; Zwiegespräch nur angekündigt. |

Maße danach: DE `moment` 36 641 Zeichen (Fassung 3: 35 390), EN 35 565 (34 372); durch die
Notbremse auch DE `gemeinsam` 33 751 und EN 32 658 leicht verändert. Die Sperrklinke ist neu
gesetzt. Der Kompass liegt damit über dem Budget „Summe des Ersetzten"; die Zusätze sind
Entscheidungen aus dem Blindlesen, keine Regeln obendrauf. Tests: `lk3-kompass.spec.js`
prüft die Fassung 4 (Kompass, Eskalation, Notbremse). Volle Suite: 3848 grün, 1 rot
(`eingangs-frage`, wie auf `main`).

## Offen und bekannt

- Die Leseanleitung wurde an denselben Verläufen geschärft, an denen sie gemessen wurde.
  Eine Gegenprobe mit neuen Verläufen fehlt, die Eval ist die erste unabhängige Messung.
- In der Probe las das Modell die Haltung viermal „offen", wo die Bestimmung „geschützt" sah.
  Der Kompass hält dagegen mit „im Zweifel die frühere Haltung". Ob das reicht, zeigt die Eval.
- Übertrag auf den Einzel-Reflexionsraum: eigener Sprint mit eigenen Verläufen.

## Rücknahme

Der Patch ersetzt ganze Dateien. Rücknahme über `git checkout bf3a195 -- <Pfade>` und Löschen
der neuen Dateien, oder vor dem Anwenden einen Branch anlegen.
