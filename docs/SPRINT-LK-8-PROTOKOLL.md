# Sprint LK-8 · GLM als unabhängiger Zweitweg · Protokoll

**Stand:** 17.12.2026 · Basis main 8bf5db8 (LK-7 gemerged) · Plan `knowledge/claude/sprintplan-LK-8-glm-zweitweg.md` (Projektablage)

## Entscheidungen Cars10 (17.12.)
- Modellentscheidung nach Blindvergleich Runde 3: Sonnet priorisiert, GLM-Nachbesserung zuerst, „so dass wir unabhängiger bleiben".
- F1 ja: LK-7 vor dem Lauf mergen (Judge im Batch, Szenarien-Auswahl). Erledigt: Merge 8bf5db8.
- F2 ja: Nachbesserung nur als allgemeine Regeln für alle Modelle.
- F3 ja: GLM 5.4 als eigener Lauf mitmessen.

## Teil 1 (dieser Patch)
- S1: `docs/modellentscheidung.md` §9 (Blindvergleich Runde 3, Entscheidung, Bedingungen).
- `evals/modellvergleich.json`: Lauf **G** `zai-glm-5-4` (Mistral, Denkaufwand low, Deckel 16384 wie D).
- `evals/preise.json`: `zai-glm-5-4` zum Preis von 5.3 (1,40 / 4,40 $; laut Vergleichsseiten gleich, Mistral-Modellseite ohne Preis).
- Test `tests/unit/lk8-glm-zweitweg.spec.js`: Lauf G vorhanden und wie D eingestellt, Preis gepflegt.

## S2 · Nachmessung (bei Cars10, lokal)
```
git checkout main && git pull
node scripts/modellvergleich.js --paket lk3 --nur D,G --n 3 --ordner lk8 --judge-batch
```
Kosten geschätzt aus LK-5: je Lauf rund 2,05 $ mit Judge im Batch (2,73 $ live), zusammen rund 4,10 $. Ergebnisse `evals/ergebnisse/lk8/` hochladen.

## Offen (Teil 2)
- S3: Prompt-Nachbesserung aus den GLM-Fehlbildern und den Blindvergleich-Hinweisen (Körperfrage nur bei unklarem Gefühl, Nebeneinanderlegen mit Anschlusspunkt, zielgerichtet fragen, Zustimmung vor dem Einstieg, indirekt Gesagtes benennen, Gefühl benennen, Beispiele bei Unklarheit, Pacing für die, die warten musste, beim Prozess bleiben).
- S4: Gegenprobe B,D/G auf den betroffenen Szenarien.
- S5: schriftliche Auskunft Mistral zur Region.
