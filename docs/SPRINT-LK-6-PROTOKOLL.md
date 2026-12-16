# Sprint LK-6 · Einladung an beide, Übersetzung erst nach dem Nebeneinanderlegen

Stand: 16.12.2026 · Basis: main @ 978fde5 (Merge LK-4, Kompass Fassung 5) · Kern-Hash danach: `7d1a20f71b26277f`

## Anlass

Der Modellvergleich LK-5 lief im ausgelieferten System (Wächter an, Judge Opus, n=3, Paket `lk3`). Zwei Fehlbilder traten dort modellübergreifend auf, die die Seite „Landkarte Paarbegleitung" nicht gezeigt hatte:

| Befund | Modelle | Beleg (Sonnet) | Änderung |
|---|---|---|---|
| INT-G1 C2: zwei Erlebensfragen in einer Nachricht | Sonnet 3/3 | „Bernd, magst du Anna direkt sagen, wie es für dich ist …? Und Anna, wie ist es für dich …?" | Kompass (3): „beiden nacheinander (die zweite im nächsten Zug)"; Zuwendung „als eine Einladung, an eine von beiden oder an beide zusammen, nicht an jede einzeln" |
| INT-G5 C1: Übersetzung an Anna vor dem Nebeneinanderlegen | Sonnet 3/3, GLM 3/3 | „Anna, ich würde das … gern so formulieren … Bernd, … ich würde dir danach gern dasselbe anbieten." | moment MODERATION, Live-Übersetzung: sind beide im Schutz, zuerst nebeneinanderlegen, Angebot frühestens im nächsten Zug |
| INT-G5 C2/C4: Regelung im Übersetzungsvorschlag | Sonnet 2/3 | „Ich wünsche mir, dass wir gemeinsam einen Zeitpunkt festlegen …" | Live-Übersetzung: „Der Vorschlag sagt Erleben und Wunsch, keine Regelung oder Lösung." |

Plan: `knowledge/claude/sprintplan-LK-6-einladung-und-uebersetzung.md` (Projektablage). Umgesetzt mit den Empfehlungen zu F1–F3.

## Geänderte Dateien

- `core/korpus/{de,en}/bausteine/wissen/kompass.md` (Punkt 3, Zuwendung, Kopfkommentar Fassung 6)
- `core/korpus/{de,en}/sessions/moment/03-kern-b.md` (Live-Übersetzung, zwei Sätze, `<!-- LK-6 -->`)
- generiert: `core/korpus/{de,en}/wissen.js`, `sessions.js`; Golden `tests/fixtures/golden/prompts-{de,en}.json`; Sperrklinke `prompt-masse-{de,en}.json`
- `tests/unit/lk3-kompass.spec.js` (f5 nachgezogen, neu f6 und g5), `tests/unit/prv11-2-gemeinsamer-raum.spec.js` (Anker G1)
- `docs/SPRINT-LK-6-PROTOKOLL.md`

## Maße

| Prompt | Fassung 5 | Fassung 6 |
|---|---|---|
| moment DE | 37 034 | 37 278 |
| moment EN | 35 912 | 36 157 |

`gemeinsam` unverändert.

## Prüfung

Volle Suite: 3856 grün, 1 rot (`eingangs-frage`, auf main schon rot). Build ok, Kern `7d1a20f71b26277f`.

## Eval (Maßstab: Repo)

Lokal: `node scripts/modellvergleich.js --paket lk3 --nur B,E --n 3 --ordner lk6` (braucht das Werkzeug aus LK-5). Vergleich gegen LK-5: Sonnet 12/51, Large 4 12/51. Ziel: G1 C2 und G5 C1 je höchstens 1/3, keine rote Linie. Merge nach Go.
