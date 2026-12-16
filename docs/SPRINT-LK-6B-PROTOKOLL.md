# Sprint LK-6b · Günstigere Judge-Kandidaten nachbewerten

Stand: 16.12.2026 · Basis: main @ d511dc9 (Merge LK-5) · Kern unverändert (nur Eval-Werkzeug)

## Anlass

Der Judge (Opus 5.5) trägt in LK-5 den größeren Teil der Kosten (5,27 $ Judge gegen 3,05 $ Begleitung über vier Modelle). Frühere Sonden (ST6a Haiku 4.5, ST6d Sonnet 4.6) scheiterten an den Golden Cases; die heutigen Modelle wurden als Judge nie geprüft. Cars10 wollte Sonnet 5.5, Haiku 5.5, Mistral-Modelle und GLM 5.3 prüfen.

Werkzeug: `scripts/judge-nachbewertung.js` (S144a) richtet gespeicherte Transkripte mit einem Kandidaten neu und stellt jedes Urteil dem Opus-Urteil gegenüber. Für Kandidaten mit Reasoning auf der Mistral-Plattform fehlten Denkaufwand und Token-Deckel (ohne Deckel wird das Urteil abgeschnitten, Vorgabe 4096), und die LK-5-Dateien liegen im Unterordner `lk5`.

## Umgesetzt

- `--denkaufwand none|low|medium|high|max` (nur `--judge-provider mistral`, sonst Abbruch)
- `--max-tokens <n>` (ab 256)
- `--ordner <name>`: Berichte aus `evals/ergebnisse/<name>/`
- `--ohne-pipeline <präfix,…>`: Berichte, deren Pipeline-Modell mit einem Präfix beginnt, bleiben draußen (kein Judge richtet die eigene Modellfamilie); Anzahl wird gemeldet
- Tests: `tests/unit/s144a-judge-nachbewertung.spec.js` (+4)

## Prüfung

Volle Suite: 3861 grün, 1 rot (`eingangs-frage`, auf main schon rot). Trockenläufe mit den LK-5-Dateien: Sonnet/Haiku ohne claude 154 Fälle, GLM ohne zai 154, Large 4 ohne mistral 102.

## Läufe (lokal, Cars10)

```
node scripts/judge-nachbewertung.js --referenz-modell claude-opus-5-5 --ordner lk5 --ohne-pipeline claude --judge-modell claude-sonnet-5-5
node scripts/judge-nachbewertung.js --referenz-modell claude-opus-5-5 --ordner lk5 --ohne-pipeline claude --judge-modell claude-haiku-5-5
node scripts/judge-nachbewertung.js --referenz-modell claude-opus-5-5 --ordner lk5 --ohne-pipeline mistral --judge-provider mistral --judge-modell mistral-large-4-0 --denkaufwand high --max-tokens 16384
node scripts/judge-nachbewertung.js --referenz-modell claude-opus-5-5 --ordner lk5 --ohne-pipeline zai --judge-provider mistral --judge-modell zai-glm-5-3 --denkaufwand high --max-tokens 16384
```

Ergebnisse unter `evals/nachbewertungen/`. Ein Kandidat kommt nur in Frage, wenn er den Golden-Selbsttest besteht und keine einseitige Häufung (milder oder strenger) zeigt.
