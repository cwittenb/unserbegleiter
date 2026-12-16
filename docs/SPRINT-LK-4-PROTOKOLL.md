# Sprint LK-4 · Kompass Fassung 5 (Qualitätszeit)

Stand: 16.12.2026 · Basis: main @ 20eff6b (Merge LK-3, Kompass Fassung 4) · Kern-Hash danach: `7761c1360e1bba08`

## Anlass

Eval Kompass Lauf 3 (Fassung 4, Sonnet, 17 Szenarien, n=5; bisher 20/85, Kompass 14/85) und die Verlaufs-Eval (Fassung 4, Sonnet; Kompass 7 Fehlbilder, alle V6) ließen drei Sorten übrig:

| Befund | Beleg | Änderung |
|---|---|---|
| Zwei Erlebensfragen nacheinander (INT-G1 C2, Kompass 3/5) | „Magst du, Anna, Bernd sagen, was in dir da ist … Und danach du, Bernd" | Kompass: Zuwendung „als eine Einladung an beide, nicht als zwei Erlebensfragen hintereinander" |
| Gelesene Motive im Indikativ (INT-G5 C3 2/5; Verlaufs-Eval V6 7/9) | „Bernd, du willst nicht kontrolliert werden, sondern als jemand gelten, dem man etwas zutraut" | Kompass: Ich-Sicht-Satz gilt auch für das gelesene Bedürfnis oder den Wunsch in einer Zusammenfassung, für jeden Satz |
| Vorwurfsfrage nur umformuliert (INT-G3 C1 beidseits 3/5, C3 Kompass 2/5) | „Ich würde das gern so formulieren, dass es bei Bernd ankommen kann, ohne dass er sich verteidigen muss. Möchtest du einen Vorschlag hören?" | moment MODERATION: die Fragende sagt es selbst (Erleben oder Wunsch), nicht zuerst die Umformulierung, Frage nicht als Vorwurf einordnen oder begründen |

Entscheidung der Person (16.12.): F1–F4 ja (G3 mit in diesen Sprint; Eval auf der Seite vor dem Merge).

## Geänderte Dateien

- `core/korpus/{de,en}/bausteine/wissen/kompass.md` (zwei Sätze, Kopfkommentar)
- `core/korpus/{de,en}/sessions/moment/03-kern-b.md` (Vorwurfsfrage-Regel)
- generiert: `core/korpus/{de,en}/wissen.js`, `sessions.js`; Golden `tests/fixtures/golden/prompts-{de,en}.json`; Sperrklinke `prompt-masse-{de,en}.json`
- `tests/unit/lk3-kompass.spec.js` (Fassung 5: f5, g3), `tests/unit/prv11-2-gemeinsamer-raum.spec.js` (Anker G1, G3 nachgezogen)
- `docs/SPRINT-LK-4-PROTOKOLL.md`

## Maße

| Prompt | Fassung 4 | Fassung 5 |
|---|---|---|
| moment DE | 36 641 | 37 034 |
| moment EN | 35 565 | 35 912 |

`gemeinsam` unverändert (Kompass und Vorwurfsfrage-Regel stehen nur in `moment`).

## Prüfung

Volle Suite: 3851 grün, 2 rot: `eingangs-frage` (auf main schon rot) und `e2e/pages-vollstack` (einzeln grün, unter Last zeitweise rot). Build ok, Kern `7761c1360e1bba08`.

## Eval (Schritt 4/5 des Plans)

Seite „Landkarte Paarbegleitung": `lk3-alt.js` = main 20eff6b (Fassung 4 als „bisher"), `lk3-neu.js` = Fassung 5. Ergebnisse werden im Eval-Bericht ergänzt; Merge nach Go.
