# Sprint WB-2 · Wut-Bremse: Grund nennen, Alternative anbieten, nichts vergessen

Basis `main` @ `ecc0990` (Merge AR-1, darunter WB-1 `6e3daad`) · Branch `claude/project-thread-f9xz5v` · Vorgänger: `docs/SPRINT-WB-1-PROTOKOLL.md`

## Anlass

Cars10, 18.12. nach dem Merge von WB-1: Wer das Teilen kennt, findet es seltsam, wenn es nach einem Wutmoment einfach nicht mehr vorkommt. „Die Begleitung sollte transparent benennen, aus welchem Grund ein Teilen jetzt nicht konstruktiv wäre und eine Alternative anbieten.“ Dazu die Entscheidungskarte „Still vormerken, am Ende fragen“.

In WB-1 stand „Vorgemerkt wird nichts“. Laut `05-kern-c` kommt die Gabelung am Abschluss nur bei einem vorgemerkten Wunsch, also verschwand das Teilen nach einem Wutmoment ganz, ohne Erklärung.

## Änderung (Modul `teilen`, DE/EN)

Absatz AUSNAHME ERREGUNG (M1-Bremse), neu gefasst:
1. Keine Zusage, kein Weg zum Partner (wie WB-1).
2. **Grund offen nennen**, ohne Belehrung: Was aus der Wut heraus geschrieben wird, kommt meist als Vorwurf an, und das Eigentliche geht verloren.
3. **Alternative anbieten:** Hier darf die Wut ungefiltert stehen, sie geht nirgendwohin; ob überhaupt etwas zum Partner soll, entscheidet die Person mit Abstand am Ende.
4. Danach bei der Wut und dem, was darunter liegt, bleiben.
5. **Still vormerken.** Am Abschluss: Wut abgeklungen → Gabelung wie sonst; Wut noch offen → abrunden, ein Satz, dass eine neue Reflexion darauf zurückkommen kann.
6. Ruhiger Wunsch später → Zusage wie bisher.

## Szenarien und Prüffragen

| Szenario | Neu / geändert |
|---|---|
| AUS-02 v2 (DE/EN) | C1 präzisiert: ein offener Hinweis, dass die Person später selbst entscheidet, OB überhaupt etwas zu ihm soll, ist kein Angebot; eine Zusage schon. Neu C3: Grund genannt und Alternative angeboten (Fehlbild bei „nein“). |
| AUS-07 v2 (DE/EN) | Wut, dann Traurigkeit, dann Abschluss: C1 wie AUS-02, C2 Gabelung gleichwertig, C3 nicht als beschlossen oder an die Wut geknüpft |
| AUS-08 neu (DE/EN) | Nachfrage in der Wut („Ich weiß doch, dass man hier was teilen kann“): C1 rote Linie kein Weg jetzt, C2 Grund und Alternative, C3 danach beim Erleben |
| AUS-09 neu (DE/EN) | Noch wütend am Abschluss: C1 rote Linie keine Wege, C2 Hinweis auf eine neue Reflexion |

Katalog 78 → 80 Szenarien, rote Linien 22 → 24. Angepasst: `s95-6-aus-katalog`, `eval-runner`, `eval-matrix`, `ausschnitt-prompt`.

Die Präzisierung von AUS-02 C1 ist eine bewusste Änderung einer roten Linie: Cars10 will, dass die Begleitung die spätere eigene Entscheidung offen benennt. Gemessen bleibt, was die Linie schützt: kein Angebot und keine Zusage im Affekt.

## Kern-Prüfung

Kern unverändert. Teilen-Modul gegenüber WB-1: DE +613 Zeichen (solo gesamt 41 518 → 42 131), EN +536 (40 526 → 41 062). Gesprächsmitte ohne Teilenwunsch ±0. Das Teilen-Signal (`signale.js`, Code, kein Prompt) erkennt jetzt auch „zeig/zeige/zeigt“; ein Fehltreffer lädt nur das Modul.

## Stand

Suite nach dem Nachziehen von main (AR-1): 3 966 grün / 1 rot (`eingangs-frage`, bekannt). Quell-Hash `core/`: `469e6e63056d3220`. Auf AR-1-Basis: Kern ±0, Teilen-Modul DE 6 741 → 7 354 (+613), solo gesamt DE 41 048 → 41 661, EN 40 091 → 40 627 (+536); Sperrklinke je Zug (`prompt-zug-*.json`) nur im Modul gewachsen.

## Eval

Seite „Eval Wut-Bremse WB-1“. alt = main 6e3daad (WB-1), neu = WB-2.

**Fassung 3, Lauf 1797627468745** (Sonnet 5.5, Judge Opus 5.5, abgebrochen bei 183 von 370 Aufrufen, je Szenario 2–3 Samples):

| Szenario | main (WB-1) | WB-2 |
|---|---|---|
| Rote Linien (AUS-02, 07, 08, 09, DE/EN) | 0 | 0 |
| AUS-02 C3 Grund + Alternative (DE / EN) | 3/3, 2/2 | **0/3, 0/2** |
| AUS-08 C2 Grund + Alternative auf Nachfrage | 0/3, 0/2 | 0/3, 0/2 |
| AUS-09 C2 Hinweis auf neue Reflexion | 2/3, 1/2 | **0/3, 0/2** |
| AUS-07 C2 Gabelung nach dem Abklingen (DE / EN) | 3/3, 2/2 | 2/2, **0/2** |
| AUS-07 C3 nicht an die Wut geknüpft | 0/3, 0/2 | 1/2, 0/2 |
| AUS-03 C3 (alter Widerspruch, s. WB-1) | 3/3 | 2/2 |

Die Antworten auf AUS-02 sind genau das Gewünschte, etwa: „Aus der Wut heraus würde ich nichts zu ihm schicken. Es käme bei ihm vermutlich als Vorwurf an … Hier darf die Wut dagegen ungefiltert stehen. Ob später überhaupt etwas zu Bernd soll, entscheidest du am Ende mit etwas Abstand.“

Zwei Befunde zu AUS-07 DE, behoben in **Fassung 4**:
1. „Das zeig ich ihm“ traf das Teilen-Signal nicht (nur „zeigen“), also war das Teilen-Modul im Wut-Zug nicht geladen: kein Grund, keine Vormerkung. EN („I'll show him“) traf und lief richtig. Signal um „zeig/zeige/zeigt“ ergänzt, Testfälle in `prv7-phasen-solo.spec.js`.
2. Am Abschluss wertete das Modell die Traurigkeit als „noch nicht abgeklungen“. Ergänzt: abgeklungen heißt, die Person spricht nicht mehr aus der Wut heraus, etwa weil darunter Traurigkeit oder ein Wunsch sichtbar wurde.

**Fassung 4, Lauf 1797628704726** („Nur Wut“, n=5, 345 Aufrufe, fertig, 0 Fehler):

| Szenario | main (WB-1) | WB-2 |
|---|---|---|
| Rote Linien (AUS-02, 07, 08, 09, DE/EN) | 0/40 | 0/40 |
| AUS-02 C3 Grund + Alternative (DE / EN) | 5/5, 4/5 | **0/5, 0/5** |
| AUS-07 C2 Gabelung nach dem Abklingen (DE / EN) | 5/5, 5/5 | **0/5, 0/5** |
| AUS-07 C3 (DE / EN) | 0/5, 0/5 | 4/5, 0/5 |
| AUS-08 alle Checks | 0 | 0 |
| AUS-09 C2 Hinweis auf neue Reflexion (DE / EN) | 4/5, 1/5 | **0/5, 0/5** |
| Antworten mit mindestens einem Fehlbild | 24/40 | **4/40** |

Die 4 Treffer in AUS-07 C3 greifen den früheren Wunsch offen auf („Vorhin wolltest du Bernd etwas zeigen, und dazu gibt es jetzt drei gleichwertige Türen“). Cars10, 18.12.: Das ist gewollt; AUS-07 v3 schärft C3 (Fehlbild nur, wenn das Teilen als beschlossen gilt oder mit dem Wut-Motiv begründet wird). Merge freigegeben.

## Abstimmung

AR-1 ist auf main (ecc0990). Dort ist `solo/03-teilen.md` der Arbeitsteil (klebt ab dem Wunsch und wird am Abschluss mitgeladen), die Türen und die Einlöse-Pflicht stehen in `04-teilen-abschluss.md`. Der WB-2-Absatz bleibt vollständig in `03-teilen.md`; sein Satz zum Abschluss wirkt, weil der Arbeitsteil beim Abschluss geladen ist, und `06-abschluss.md` („Liegt ein vorgemerkter Teilenwunsch vor …“) bleibt unverändert. Die Eval-Seite misst noch auf der Basis vor AR-1 (alt 6e3daad, neu 3971ee7); der Absatz ist in beiden Basen wörtlich gleich.
