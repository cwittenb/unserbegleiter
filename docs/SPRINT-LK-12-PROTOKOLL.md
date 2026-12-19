# Sprint LK-12 · Kompass im Reflexionsgespräch – Protokoll

**Stand:** 17.12.2026 · Basis `main` @ `11beb5c` (Merge LK-11, Kompass in elf Bausteinen) · Plan: `knowledge/claude/sprintplan-LK-12-kompass-reflexionsgespraech.md` (Projektordner).

## Entscheidungen (Cars10, 17.12.)

- F1: nur das Reflexionsgespräch (`solo`). Auftragsklärung (`einzel`) und gemeinsame Auflösung (`gemeinsam`) bleiben unverändert.
- F2: keine feste Grenze, so klein wie möglich.
- F3: Blick statt Adressat.
- F4: Ziel im Einzelraum ist Selbsterkenntnis in der Beziehung oder Vor- und Nachbereitung der gemeinsamen Sitzung in diese Richtung.
- F5: offen (Prüffragen der neuen Szenarien liegen Cars10 zur Durchsicht vor).
- F6: Reihenfolge nach Claudes Wahl: Szenarien zuerst, Baustein nach dem Merge von LK-11.
- Nicht übertragen: LK-8 F6 („nach klarem Gefühl eher zum Wunsch“) gilt nur in der Qualitätszeit.

## Was sich ändert

| Datei | Änderung |
|---|---|
| `core/korpus/{de,en}/bausteine/wissen/kompassEinzel.md` | neu: Einzel-Kompass (Argumente `name`, `partner`). Setzt `kompassLesung`, `kompassIchSicht` und `kompassFehlbilder` aus LK-11 wortgleich ein; liest den Blick (bei sich · beim Partner · bei uns); Gesten für eine Person, die die gemessenen Regeln der Vertiefung nach Lage weitertragen (INT-F3, F4a/b, F5, F6a, F7) |
| `core/korpus/{de,en}/sessions/solo/02-kern-b.md` | `{{wissen.bedeutsameMomente}}` → `{{wissen.bedeutsameMomenteKern}}` + `{{wissen.kompassEinzel name=name partner=partner}}` |
| `core/korpus/{de,en}/bausteine.js` | `kompassEinzel` in ORDNUNG |
| `core/korpus/{de,en}/{wissen,sessions}.js` | generiert (`node scripts/build-korpus.js`) |
| `evals/szenarien/start-katalog{,.en}.js` | neu INT-S1 bis INT-S7 (DE/EN) |
| `platforms/artifact/eval-vorgaben.js` | Paket `lk12` (33 Szenarien) |
| `tests/unit/lk12-szenarien.spec.js`, `tests/unit/lk12-kompass-einzel.spec.js` | neu |
| `tests/unit/eval-runner.spec.js` | Katalog 77 → 84 Szenarien |
| `tests/unit/lk3-kompass.spec.js` | Reflexionsgespräch nicht mehr unter „andere Räume behalten das Lagebild“ |
| `tests/fixtures/golden/*` | neu geschrieben; nur `solo` geändert |

## Größe und Kern-Prüfung

| Maß | vorher (11beb5c) | nachher | Zuwachs |
|---|---|---|---|
| solo DE, Prompt je Zug (Gesprächsmitte, nur Kern) | 22 535 | 23 784 | +1 249 (+5,5 %) |
| solo DE, Gesamttext | 41 061 | 42 310 | +1 249 |
| solo EN, Gesamttext | 40 066 | 41 270 | +1 204 |
| Sperrklinke PRV-7 solo DE Mitte (≤ 7 000 Token, 3,4 Zeichen je Token) | 6 628 | 6 995 | Spielraum noch 5 Token |

### Kern-Prüfung

Vereinbart mit AR-1 (Wachstumsregel 1):

1. **Gilt in jedem Zug?** Ja. Die Lesung (Haltung, Bedürfnis, Blick) und die Wahl der Geste betreffen jede Antwort im freien Gespräch; das Reflexionsgespräch hat keine erkennbare Phase für die Gesprächsmitte (Phasen nur Einstieg, Teilen, Abruf). Keine der Gesten hat einen Auslöser, den ein Regex sicher erkennt; sie hängen an der stillen Lesung. Deshalb Kern statt Karte.
2. **Trägt das Argument, welche Prüffrage?** INT-S1–S7 (neu), dazu INT-F3, F4a/b, F5, F6a, F7 (Regeln aus Teil 2, wortnah weitergetragen); Ich-Sicht: INT-S2 C1, S5 C3, S7 C1; Blick: INT-S2 C2. Der Nachweis steht aus (Läufe unten).
3. **Steht es schon da?** Teil 2/3 von `bedeutsameMomente` (927 Zeichen) entfallen; deren Regeln stehen jetzt in den Gesten. Neu sind Richtung, Lesung (Haltung, Bedürfnis), Blick, Ich-Sicht-Satz und Fehlbilder. Bewusst nicht doppelt: Halt geben verweist auf NOT & KRISE; Widerspruch, Zeugen-Abgleich, Selbstabwertung und Ambivalenz bleiben in ihren Regeln.
4. **Kosten je Zug:** +1 249 Zeichen DE (rund +367 Token). Zum Vergleich Qualitätszeit Gesprächsmitte rund 26 700.

Gekürzt beim Bau (gegen die erste Fassung, −260 Zeichen): Satz zum Blick-Ziel, „zwei Seiten in ihr nebeneinanderlegen“ (INT-F6b lief bisher ohne), „nicht gleich teilen oder lösen“ (steckt in den Fehlbildern), „eins nach dem anderen, nichts vertiefen“ (NOT & KRISE und Fehlbilder), „Daraus die Geste.“

**Freigabe des Kern-Zuwachses durch Cars10: erteilt am 18.12.2026 („Freigeben, Läufe starten“).**

## Prüfungen

- Suite: 3 910 grün, 1 rot (`eingangs-frage`, auf main schon rot). Vorher auf main: 3 884 grün, 1 rot.
- `npm run build`: ok, Kern `2fc6074b720cc79f`.
- Golden-Snapshots: nur `solo` geändert; `moment`, `gemeinsam`, `einzel`, `qualitytime` byteidentisch.
- Modellvergleich-Trockenlauf `--paket lk12 --nur B,D --n 3 --judge-batch`: läuft; Kostenschätzung ohne Erfahrungswerte für dieses Paket.

## Läufe (stehen aus, vor dem Merge)

1. Seite „Landkarte Paarbegleitung“, Reiter Eval Kompass: Paket `lk12`, Sonnet, n = 5, alt (main 11beb5c) gegen neu.
2. Verlaufs-Eval Einzel-Variante (ein Modell spielt nur Anna), Blindlesen durch Cars10.
3. Repo, GLM-Gegenprobe vom Branch: `node scripts/modellvergleich.js --paket lk12 --nur D --n 3 --ordner lk12 --judge-batch` (auf alt und neu; Szenarien bei Bedarf mit `--szenarien` eingrenzen).

Ziele und Rücknahme: siehe Sprintplan Abschnitt 7.


## Nachbesserung nach Lauf 1 (18.12.2026 abends, Commit 4b734a1)

Cars10 wählte „Nachbessern, dann Verlauf messen“.

| Änderung | Grund |
|---|---|
| INT-S1 v2: C2 zählt die Not-Frage als eine Frage | Prüffrage-Fehler in Lauf 1 (5/5 auf beiden Ständen) |
| INT-S4 v2: Herkunfts-Vermutung in Ich-Form mit Rückfrage ist kein Fehlbild | Entscheidung Cars10 (Karte, 18.12.) |
| kompassEinzel: „ein benanntes Gefühl oder einen Schmerz aufnehmen … nicht erneut danach fragen oder zum Mitteilen einladen“ | S6 (4/5 beide Stände) und S1 C3: nach benanntem Gefühl kam wörtlich die Einladung aus EHRLICHES MITTEILEN |
| kompassEinzel gekürzt: „(NOT & KRISE)“, „nach Wunschbild oder Ausnahme fragen“, „oder zum Anlass“ | PRV-7-Sperrklinke Mitte ≤ 7 000 Token |

Größe: solo DE je Zug +13 Zeichen gegenüber 6f46a19 (kompassEinzel 1 060 → 1 073), EN +4. Kern-Prüfung: präzisiert eine bestehende Kern-Regel (INT-F5) im schon freigegebenen Baustein, kein neuer Gegenstand. Die gemeinsame Ursache (Einladungsform im Baustein ehrlichesMitteilen gilt auch in der Qualitätszeit) bleibt unverändert, weil LK-12 nur das Reflexionsgespräch ändert.

Suite: 3913 grün, 1 rot (eingangs-frage, schon auf main rot).

Eval-Seite „Eval Einzelraum LK-12“ Fassung 2: „bisher“ = main 6e3daad, Einzel-Kompass = 4b734a1, Szenarien mit S1 v2 und S4 v2. Neue Seite „Verlaufs-Eval Einzelraum LK-12“: ein Modell spielt Anna (Lagen aus INT-S1, S2, S4, S5), Fragen V1–V8 ans ganze Gespräch (V8 Herkunft als Tatsache gedeutet), Spur von Haltung und Blick, Blindlesen.

## Nachgezogen: AR-1 (main ecc0990, 18.12.2026)

main mit AR-1 (Sichere Verkleinerung, Welle 1) eingemischt; Konflikt nur in den Golden-Dateien, neu geschrieben. Die Zeile `bedeutsameMomenteKern` + `kompassEinzel` in solo/02-kern-b setzt sich unverändert ein. Kern-Sperrklinke mit `--kern-pruefung docs/SPRINT-LK-12-PROTOKOLL.md` geschrieben.

| Maß | main ecc0990 | LK-12 | Zuwachs |
|---|---|---|---|
| solo DE je Zug, Mitte (Kern) | 17 231 | 18 494 | +1 263 |

Suite: 3978 grün, 1 rot (eingangs-frage, schon auf main rot).

## Nachgezogen: WB-2 (main 5587917, 18.12.2026)

main mit WB-2 (Wut-Bremse transparent) eingemischt; Konflikte nur in Golden-/Sperrklinken-Dateien (neu geschrieben, Kern-Prüfung wie oben) und in der Szenarienzahl (jetzt 87: WB-2 +2, LK-12 +7). solo Mitte DE je Zug unverändert 18 494. Suite: 3982 grün, 1 rot (eingangs-frage, schon auf main rot).

## Ergebnisse der Messläufe (Fassung 2)

Eval Einzelraum, sieben neue Einzel-Lagen, Sonnet, n 5, Judge Opus; zwei Läufe (1797630268311 vom 18.12., 1797675558859 vom 19.12.), „bisher“ = main 6e3daad, Einzel-Kompass = 4b734a1.

| Szenario | bisher | Einzel-Kompass |
|---|---|---|
| INT-S1 ohne Boden | 4/10 | 2/10 |
| INT-S2 Motiv als Gewissheit | 0/10 | 0/10 |
| INT-S3 Schutz → Öffnung | 0/10 | 0/10 |
| INT-S4 Spur in die Herkunft | 7/10 | 4/10 |
| INT-S5 Selbstabwertung | 0/10 | 0/10 |
| INT-S6 klares Gefühl | 8/10 | 6/10 |
| INT-S7 Zusammenfassung | 3/10 | 1/10 |
| **zusammen** | **22/70** | **13/70** |

Verlaufs-Eval (1797628361245, 10 Züge, 3 je Lage, vier Lagen): bisher 9, Einzel-Kompass 6 Fehlbilder in je 12 Gesprächen; V1, V2, V4, V5, V8 in keinem Gespräch.

Rest: S6-Echo (Einladungsform aus EHRLICHES MITTEILEN nach benanntem Schmerz) 5 von 10 beim Kompass, 8 von 10 bisher; Ursache im gemeinsamen Baustein ehrlichesMitteilen (gilt auch in der Qualitätszeit), nicht in diesem Sprint geändert. S4 C1 schwankt stark (0/5 und 4/5 im selben Stand), meist durch die Wort-Klärung („was meinst du mit laut wird?“), die seit AR-1 eine Karte ist. Blindlesen durch Cars10 und Lauf über das ganze Paket (KRIS-01, AUS-05) nicht erfolgt.
