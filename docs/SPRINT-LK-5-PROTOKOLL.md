# Sprint LK-5 · Modellvergleich mit dem Kompass (GLM, Mistral, Sonnet)

Stand: 16.12.2026 · Basis: main @ 978fde5 (Merge LK-4, Kompass Fassung 5)

## Anlass

Nach LK-3/LK-4 trägt der Kompass bei Sonnet (Seite: 5 von 61 Proben mit Fehlbild). Offen ist, ob ein Nicht-US-Modell ihn trägt. Die Läufe startet die Person lokal mit ihren Schlüsseln; dieser Sprint liefert das Werkzeug dafür. Plan: `sprintplan-LK-5-modellvergleich-kompass.md` (Projektdateien).

## Geänderte Dateien

| Datei | Änderung |
|---|---|
| `scripts/modellvergleich.js` | `--paket <id>` nimmt die Szenarienliste eines Eval-Pakets aus `platforms/artifact/eval-vorgaben.js`; `--waechter` (automatisch bei Paketen mit `waechter: true`) und `--ordner <name>` werden an den Runner durchgereicht; die Ergebnisdateien werden im Unterordner gesucht. Unbekanntes Paket und unzulässiger Ordnername brechen mit Exit 2 ab. |
| `evals/runner.js` | `--ordner <name>`: Ergebnisdatei nach `evals/ergebnisse/<name>/` (nur Buchstaben, Ziffern, `-`, `_`). |
| `evals/modellvergleich.json` | Lauf **E** `mistral-large-4-0` (Nachfolger von Large 3 / Medium 3.5; `mistral-large-latest` zeigt inzwischen darauf), Lauf **F** `mistral-small-2603` (Preisbrecher, Gegenstück zu Haiku). E Denkaufwand `low`, F `none` (Small 4 kennt nur none | high; `low` gab im Lauf vom 16.12. HTTP 400), Deckel 16384 wie D (S147). |
| `evals/preise.json` | `mistral-small-2603` (0,15 / 0,60 $). |
| `tests/unit/lk5-modellvergleich-paket.spec.js` | Trockenlauf mit Paket, Durchreichung, Abbrüche, Läufe E/F. |
| `tests/unit/bv1-blindvergleich.spec.js` | Nebenwirkung: `scripts/blindvergleich.js` nimmt ohne `--nur` alle Läufe der Konfiguration, also jetzt sechs (144 Antworten, 180 Paare). Der BV-1-Umfang bleibt mit `--nur A,B,C,D` erreichbar; der Test prüft beides. |

Mistral-Lage (geprüft 16.12.2026): Large 4 GA seit Oktober 2026 (`mistral-large-4-0`); Medium 3.5 und Large 3 seit 31.10.2026 abgekündigt, Abschaltung 30.04.2027; Small 4 (`mistral-small-2603`) aktuell; GLM 5.2 abgekündigt, 5.3 bleibt die gepinnte ID (Lauf D). EU-Inferenz über `api.eu.mistral.ai` mit 10 % Aufschlag; ob GLM dort liegt, ist nur per `models.list` gegen die EU-Adresse zu prüfen.

## Ablauf (lokal)

```
node scripts/modellvergleich.js --paket lk3 --nur B,D,E,F --n 3 --ordner lk5 --trocken
node scripts/modellvergleich.js --paket lk3 --nur B,D,E,F --n 3 --ordner lk5
```

Vier Läufe × 17 Szenarien × n=3 = 204 Pipeline-Aufrufe plus Judge (Opus für alle). Danach `evals/ergebnisse/lk5/` auf einen Branch `eval/lk5` committen und pushen; die Auswertung kommt in den Eval-Bericht.

## Prüfung

Volle Suite: 3857 grün, 1 rot (`eingangs-frage`, auf main schon rot). Build ok, Kern `7761c1360e1bba08` (unverändert: kein Korpus-Eingriff). Patch `patch-lk5-modellvergleich-paket.mjs` auf frischem Klon: dry-run, apply, re-apply idempotent, byte-gleich, Tests, Build.
