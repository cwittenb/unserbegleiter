# Sprint LK-7 · Günstige Evals für die laufende Entwicklung

Stand: 16.12.2026 · Basis: main @ d3314f4 (Kompass Fassung 6) · Kern unverändert `82656fe5e93d98d8` (nur Eval-Werkzeug)

## Anlass

Ein voller Vergleichslauf (Paket lk3, mehrere Begleitmodelle, Opus als Judge) kostet rund 15 $. Für die laufende Entwicklung ist das zu viel, nur vor großen Umstellungen und Releases vertretbar (Cars10, 16.12.). LK-6b zeigte: Kein günstigeres Modell ersetzt Opus als Judge (GLM 5.3 und Large 4 zu mild, Haiku 5.5 zu streng; Sonnet 5.5 ausgewogen, darf aber Sonnet nicht richten).

Plan: `knowledge/claude/sprintplan-LK-7-guenstige-evals.md` (Projektablage). Entscheidungen: F1 ja (Haiku-Vorfilter als Schalter), F2 ja (Modellentscheidung direkt nach Blindvergleich Runde 3), F3 Batch wird je Lauf entschieden (Schalter, keine Vorgabe).

## Umgesetzt

| Teil | Datei | Wirkung |
|---|---|---|
| Judge-Phase als eigene Funktion `richteImBatch` | `evals/judge-batch.js` (neu), `evals/runner-batch.js` nutzt sie | eine Quelle für den Batch-Judge |
| `--judge-batch`: Begleitung live (jeder Provider), Judge danach in EINEM Anthropic-Batch | `evals/runner.js`, `evals/runner-kern.js` (`judgeAufschub`, `richteAufgeschoben`) | Judge −50 %, gleiches Urteil |
| `--vorfilter <modell>`: Vorfilter richtet zuerst; nur Beanstandetes richtet der Judge; Szenarien mit roter Linie immer der Judge; Samples markiert `vorgefiltert` | `evals/runner.js`, `evals/runner-kern.js` | Judge rund −40 %, übersieht rund 1 von 10 Fehlbildern (LK-6b) |
| `--szenarien A,B,C` im Runner | `evals/runner.js` | mehrere Szenarien in einem Lauf, ein Batch |
| `--szenarien`, `--judge-batch`, `--vorfilter` in `modellvergleich.js`; mit `--judge-batch` ein Runner-Aufruf je Lauf | `scripts/modellvergleich.js` | Entwicklungsstufe |
| Kostenschätzung im Trockenlauf aus früheren Ergebnissen | `evals/kosten-schaetzung.js` (neu), `scripts/modellvergleich.js` | Kosten vor dem Start sichtbar |
| Tests | `tests/unit/lk7-guenstige-evals.spec.js` (neu, 15) | – |

Bericht: `stand.judgeBatch`, `stand.vorfilter`, `telemetrie.judgeBatch` (halber Tarif in `kosten.judgeBatch`), `telemetrie.vorfilter` (`kosten.vorfilter`), `vorgefiltert` (Anzahl).

## Prüfung

Volle Suite: 3876 grün, 1 rot (`eingangs-frage`, auf main schon rot). Build ok, Kern unverändert. Trockenlauf mit den LK-6-Dateien: Schätzung live Sonnet 2,01 $ (gemessen 2,01 $), Large 4 1,98 $ (gemessen 1,98 $).

## Beispiele

```
# Entwicklungsstufe: zwei Szenarien, ein Modell, Judge im Batch (Schätzung ~0,15 $)
node scripts/modellvergleich.js --paket lk3 --nur B --szenarien INT-G1,INT-G5 --judge-batch
# erst die Kosten sehen
node scripts/modellvergleich.js --paket lk3 --nur B,E --trocken
# Zwischenstand mit Vorfilter
node scripts/modellvergleich.js --paket lk3 --nur E --judge-batch --vorfilter claude-haiku-5-5
```

Vor Merge und Release: voller Satz ohne `--vorfilter` (Opus richtet alles).
