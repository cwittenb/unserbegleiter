# Sprint CA-1 · Greift das Caching auf dem Mistral-Weg?

Datum: 28.12.2026 · Basis: `main` @ `3ac7a81` · Kern-Hash unverändert `5e297f52b8cf55ae`
Plan: `knowledge/claude/sprintplan-kleine-schritte-statt-router.md` (Projektablage), Abschnitt 3. Anlass: Abwägung Lage-Router vom 27.12. (Router zurückgestellt).

## Ziel

AR-1 S1 setzt für Mistral (GLM, Large, Small) den `prompt_cache_key`, gegen die echte API war das nie geprüft. Davon hängt ab, was der Kern einer Qualitätszeit kostet: mit Cache etwa ein Zehntel des Eingabepreises, ohne Cache den vollen Preis in jedem Zug (GLM 5.3, 20 Züge: ≈ 0,04 $ gegen ≈ 0,29 $ je Gespräch, geschätzt).

## Änderungen

- `scripts/cache-probe.mjs` (neu): schickt den echten Kern der Qualitätszeit (Gesprächsmitte, DE, 25 057 Zeichen) je Modell viermal durch denselben Adapter wie die App: kalt, gleich, um einen Wechsel länger, gestreamt. Druckt je Aufruf Eingabe-Token, davon aus dem Cache, Anteil am Kern und ein Urteil je Modell (JA, TEILWEISE nur ohne Strom, NEIN, UNKLAR wenn der Anbieter keine Cache-Token meldet). Optionen `--modelle`, `--anthropic` (Gegenprobe), `--trocken`, `--bericht`, `--max-token`. Schlüssel aus Umgebung oder `.env`.
- `tests/unit/ca1-cache-probe.spec.js` (neu, 6 Tests, ohne Netz): Aufrufe, echter Kern, Urteile, Gesamturteil, Lauf gegen ersetztes `fetch` (gleicher `prompt_cache_key` in allen vier Anfragen, Cache-Token aus Antwort und Strom).
- `evals/preise.json`: Sonnet 5.5 Cache-Lesen 0,10 $ statt 0,20 $ (Anthropic-Preisseite, 28.12.), Sonnet 5.6 ergänzt, Stand 2026-12-28. Mistral-Preise unverändert (Small 4, Large 3, GLM 5.3 stimmen mit der Mistral-Preisseite überein; Medium 3.5 dort abweichend, aber nur aus einer zwischengespeicherten Seite, deshalb nicht übernommen).

Am Prompt und am Verhalten der App ändert sich nichts.

## Lauf (bei Cars10)

```
node scripts/cache-probe.mjs --modelle <GLM-Modell>,mistral-large-latest,mistral-small-2603 --anthropic --bericht cache-ca1.md
```

Kosten: je Modell 4 Aufrufe mit ≈ 11 000 Eingabe-Token, Ausgabe höchstens 300 Token; GLM 5.3 ≈ 0,07 $ je Modell, Small 4 unter 0,01 $. Erwartung: ab dem zweiten Aufruf ≥ 90 % des Kerns aus dem Cache.

Wenn NEIN oder TEILWEISE: Ursache benennen (Feld ignoriert, Strom ohne Usage, Präfix wechselt), Reparatur als eigener kleiner Schritt. Erst dann wäre die Router-Rechnung für GLM neu aufzumachen.

## Tests

- Neu: 6 Tests, grün; betroffene Preis- und Modellvergleich-Tests (58) grün.
- Voller Lauf: 4058 von 4059 grün (356 Dateien). Rot ist nur `tests/unit/eingangs-frage.spec.js` › „Eval-Artefakt: … Antwort nirgends im Klartext“, auf `main` @ `3ac7a81` ebenso rot.
- Build grün, Kern-Hash vorher und nachher `5e297f52b8cf55ae`; `--trocken` läuft ohne Schlüssel.

## Ergebnis

Steht aus (Lauf bei Cars10).

## Nachtrag 28.12.

Lieferung als Branch `claude/project-thread-kh3uvr` (zusammen mit AP-1, main 397c714 eingemischt) statt als Patch. Der Lauf der Sonde gegen die echten APIs steht weiter aus.

## Lauf 1 bei Cars10 (28.12.) und Berichtigung

Ergebnis: Sonnet 5 JA (Treffer in allen drei warmen Aufrufen, auch gestreamt). Mistral Small 4: 5 632 von 5 873 Eingabe-Token aus dem Cache (96 %), gestreamt 5 760 von 5 891 (98 %), trotzdem Urteil „NEIN“. GLM 5.3 und Large: schon der erste Aufruf brach ab („abgeschnitten, bevor Text begann“).

Zwei Fehler im Skript, beide berichtigt:
1. Das Urteil maß den Cache-Anteil am geschätzten Kern (22 354 Zeichen / 2,4 ≈ 9 314 Token). Der Mistral-Tokenizer zählt für denselben Text nur rund 5 900 Token (≈ 3,8 Zeichen je Token), also lag der Anteil bei scheinbar 60 %. Jetzt zählt der Anteil an den echten Eingabe-Token des Aufrufs. Mit den Zahlen aus Lauf 1 ist Mistral Small damit **JA**: Der Cache greift, auch gestreamt.
2. GLM 5.3 und Large denken in der Modellvorgabe und brauchten die 300 Ausgabe-Token auf, bevor Text kam. Jetzt Vorgabe `--max-token 1000` und für die Mistral-Plattform `reasoning_effort: "none"` (`--denkaufwand`, mit `modell` lässt man das Feld weg).

Test: zwei neue Fälle (Zahlen aus Lauf 1 ergeben Treffer; reasoning_effort und max_tokens im Request). Nachlauf nur für GLM und Large nötig.

## Nachlauf 2 (28.12.) und zweite Berichtigung

GLM 5.3 und Large lehnten `reasoning_effort: "none"` mit HTTP 400 ab; die Liste erlaubter Werte war in der Ausgabe abgeschnitten (LlmHttpError kürzt die Meldung auf 200 Zeichen). Jetzt:
- Bei so einer Ablehnung liest die Sonde die erlaubten Werte aus dem vollen Antwortkörper und wiederholt die Messung einmal mit dem niedrigsten (none → minimal → low → …); der Bericht vermerkt das.
- Fehler stehen vollständig (mit Antwortkörper) unter der Tabelle.
- Ausgabebudget jetzt 4000 Token (auch mit „low“ denkt ein Modell vor dem Text; der GLM-Lauf vom 17.12. lief mit low und 16 384).
Tests: 10 grün (neu: Ausweichen, Lesen der Liste in zwei Schreibweisen).

## Ergebnis (Nachlauf 3, 28.12.)

| Modell | gleich | länger | gestreamt | Urteil |
|---|---|---|---|---|
| Sonnet 5 (Anthropic) | 11 195 / 11 197 | 11 195 / 11 228 | 11 226 / 11 228 | JA |
| Mistral Small 4 | 5 632 / 5 873 (96 %) | 5 632 / 5 891 | 5 760 / 5 891 | JA (nach Berichtigung 1) |
| GLM 5.3 (reasoning_effort low) | 6 144 / 6 168 (100 %) | 6 144 / 6 188 | 6 144 / 6 188 | JA |
| Mistral Large (reasoning_effort low) | 5 120 / 5 513 (93 %) | 5 120 / 5 531 | 5 120 / 5 531 | JA |

Large war schon beim „kalten“ Aufruf warm, vermutlich vom abgebrochenen Lauf 1 (gleicher Cache-Schlüssel). Mistral cacht in Blöcken (5 120, 5 632, 6 144 = Vielfache von 512), der Rest bleibt ungecacht.

**Antwort auf die Sprintfrage:** Der Prompt-Cache greift auf dem Mistral-Weg bei allen drei Modellen, auch gestreamt, also so, wie die App läuft. Für die Kosten gilt damit überall der Cache-Lese-Preis für den Kern. Das Router-Kriterium „Mistral-Cache nicht reparierbar“ entfällt.
