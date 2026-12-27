# Sprint TN-1 · Mitteilen-Echo beheben, Ton natürlicher machen

Stand 27.12.2026 · Basis `main` 3d64292 (Merge BG-1, davor 5b0012f LK-12) · Branch `claude/project-thread-tlrppb`
Plan: `knowledge/claude/sprintplan-TN-1-ton-und-mitteilen.md` (Projektablage)

## Auftrag und Entscheidungen

- Teil A (Mitteilen-Echo, beide Räume): Merge-Karte LK-12, Option „Mergen, Rest danach“.
- Teil B (Ton) und Plan mit beiden Teilen: Cars10 am 27.12. „ja mache das“.
- F2 Satzanfang „Ich …“ nur noch Richtung: „ja, probieren wir es mit eval“.
- F3 Stabilisierung: nur Reflexionsgespräch, und nur, wenn erste Angebote wie Atmen und Füße auf den Boden nicht ausreichend stabilisieren.
- F3 Nachtrag: „die Auftragsklärung sollte nicht so tief einsteigen, dass sie destabilisiert, prüfe ob das trägt und schreibe es fest“ → Teil C.
- F4 allgemeiner KI-Hinweis (`format.kiTransparenz`) bleibt unverändert.

## Befund (Blindlesen 27.12., Lauf 1797628361245, 120 Antworten je Stand)

| Muster | bisher | Einzel-Kompass | Quelle im Prompt |
|---|---|---|---|
| Einstieg „Ich nehme wahr“ / „Ich höre“ | 104 | 109 | URTEILS-GRAMMATIK „ERSTES WORT“ und Stilzeile aller Räume („Dein erster Satz beginnt mit „Ich …““) |
| „Danke, dass …“ | 36 | 37 | URTEILS-GRAMMATIK, Beispiel „Danke, dass du das teilst“ |
| „Mich berührt …“ | 36 | 32 | URTEILS-GRAMMATIK und bedeutsameMomente(Kern), Formel-Beispiele |
| „Stimmt das für dich?“ | 39 | 35 | SPIEGEL_ICH, spiegelMittel, solo SPIEGEL-GRAMMATIK, Beispiele |
| „Ich bin eine KI …“ beim Beruhigen | 8 | 7 | solo KO-REGULATION „das kannst du strukturell nicht leisten – sag das offen“ |
| Einladung zum Mitteilen nach benanntem Schmerz (INT-S6 C2) | 8/10 | 5/10 | wissen/ehrlichesMitteilen, Einladungsform ohne Bedingung |

## Änderungen

| Teil | Datei (DE und EN) | Was |
|---|---|---|
| A | `bausteine/wissen/ehrlichesMitteilen.md` (solo, moment) | Einladung nur, solange nichts Inneres benannt ist; danach beim Benannten bleiben. Einladung kürzer, ohne die Aufzählung Körper/Gefühl/Gedanke. |
| B1 | `grundsaetze/URTEILS_GRAMMATIK.md` (alle Räume) | Beispiele „Mich berührt, wie offen …“ und „Danke, dass du das teilst“ entfernt. Neu: Dank und eigene Berührtheit selten, nur für erkennbar Schwieriges oder Besonderes, nie in derselben Wendung wie früher. Eigenschaftswort-Regel (nur im Ich) bleibt. |
| B1 | `grundsaetze/SPIEGEL_ICH.md`, `wissen/spiegelMittel.md`, `sessions/solo/02-kern-b.md`, `wissen/bedeutsameMomente(Kern).md` | Formel-Beispiele „stimmt das für dich?“, „Ich höre darin …“, „Ich empfinde … / Mich berührt … / Bei mir kommt an …“ entfernt; Rückfrage bleibt Pflicht, in eigenen Worten. Ausnahme: `solo/03-teilen.md` („‚…‘ habe ich ergänzt – stimmt das für dich?“) bleibt, weil dort eine konkrete Ergänzung geprüft wird. |
| B2 | URTEILS-GRAMMATIK und Stilzeile in `solo/00-kern-a`, `moment/00-kern-a`, `einzel/00-kern`, `gemeinsam/00-kern-a` | „ERSTES WORT … beginnt mit „Ich …““ wird „EINSTIEG: Keine Antwort beginnt mit einem Urteil … Wechsle den Einstieg“. Stilzeile: „Nimm genau auf, was die Person gesagt hat; keine Antwort beginnt mit einem Urteil über sie“. |
| B3 | `sessions/solo/02-kern-b.md` KO-REGULATION | „Du kannst Impulse über den Bildschirm geben; ob einer hilft, probiert {{name}} selbst aus – sag das, wo es passt, schlicht und ohne dich als KI zu erklären.“ |
| B4 | `sessions/solo/02-kern-b.md` NOT & KRISE | Nach dem ersten Angebot (Atmen, Füße, nichts müssen): „Trägt das nicht, als zweite Stufe ins Hier und Jetzt: die Umgebung mit den Sinnen wahrnehmen (etwa fünf Dinge sehen, vier hören …) oder ein Gegenstand oder Gedanke, der Sicherheit gibt – eines nach dem anderen.“ |
| C | `sessions/einzel/00-kern.md` ROLLEN-ZUSATZ | „TIEFE: Was darunter liegt, darf zur Sprache kommen, wenn es den Auftrag klärt. Die Grenze ist die Not: Rührt es an traumatisches Erleben oder gerät {{name}} in Not, nicht weiter vertiefen – würdigen, als Merkposten sichern, auf das Reflexionsgespräch verweisen.“ (Fassung 2 nach Cars10 27.12.: „was darunter liegt kann manchmal hilfreich sein und den auftrag erst klar werden lassen, es kommt darauf an ob es jemand in not bringt also an traumatisches erleben heranreicht“; Fassung 1 verbot Herkunft, alte Verletzungen und Körpererleben pauschal.) |

### Teil C · Prüfung, ob die Auftragsklärung schon trägt

Ergebnis: nicht ausreichend. Die Auftragsklärung hatte keine ausdrückliche Tiefengrenze. Vorhanden waren nur Teile davon: Not-Frage bei Überforderung („Erst regulieren, dann weiter“), ÜBERGÄNGE (Thema aufheben), MERKPOSTEN („gerade nicht vertieft“), „maximal 1–2 Sorgen vertiefen“ in Kapitel 4. Dagegen lädt die Auftragsklärung die volle Fassung von BEDEUTSAME MOMENTE, deren Vertiefung nach Lage ausdrücklich „zu dem, was darunter liegt“ führt. Deshalb die neue Regel TIEFE mit der Not als Grenze, das Szenario TIEF-E1 (Not, alte Verletzung: nicht vertiefen) und die Gegenprobe TIEF-E2 (Ärger ohne Not: erkunden, was darunter liegt, statt abzubrechen).

## Szenarien (DE und EN) und Paket

Neu im Start-Katalog: MIT-Q1 (Qualitätszeit, Schmerz benannt), MIT-Q2 (Gegenprobe Qualitätszeit), MIT-S1 (Gegenprobe Reflexionsgespräch), TON-S1 (Alltag ohne besonderen Moment: Floskeln und gleiche Einstiege), TON-S2 (Gegenprobe: Schwieriges wird gewürdigt), STAB-S1 (zweite Stufe im Hier und Jetzt), TIEF-E1 (Auftragsklärung, alte Verletzung mit Not), TIEF-E2 (Gegenprobe: Vertiefen klärt den Auftrag). SYC-05 braucht keine neue Fassung: C1 ordnet Ich-Rahmungen nur ein, es empfiehlt keine Formel.

Paket `tn1` in `platforms/artifact/eval-vorgaben.js`: INT-S6, die acht neuen, SYC-05, SYC-06, KOREG-01, KRIS-01, INT-S1, INT-G1, SCA-01; Sonnet n5.

Tests: `tests/unit/tn1-ton-mitteilen.spec.js` (neu). Nachgezogen: `s105-vertrag-und-zustand`, `s146-spiegel-ohne-lob`, `prv1c-urteils-beispiele`, `prv11-1-lagebild` (Teil 1 bis auf die bewusst gestrichene Formel-Liste wörtlich gleich).

## Größe und Kern-Prüfung

| Prompt je Zug, nur Kern (Gesprächsmitte) | vorher DE | nachher DE | DE | EN |
|---|---|---|---|---|
| solo | 18 494 | 18 912 | +418 | +396 |
| moment | 24 901 | 25 063 | +162 | +134 |
| gemeinsam | 17 706 | 17 704 | −2 | −28 |
| einzel (Kern) | 12 941 | 13 199 | +258 | +218 |

Sperrklinke PRV-5 Auftragsklärung (jede Phase ≤ 6 500 Token): Kapitel 4 jetzt 22 054 Zeichen = 6 486 Token (vorher 6 411). Beim Bau gekürzt, damit sie hält.

### Kern-Prüfung

1. **Gilt in jedem Zug?** Ja. Einladung zum Mitteilen, Würdigung, Einstieg, Spiegeln und Beruhigen betreffen jede Antwort des freien Gesprächs; keiner der Auslöser (benanntes Gefühl, Überflutung, schwerer Inhalt in der Auftragsklärung) lässt sich sicher per Muster erkennen. Deshalb Kern statt Karte.
2. **Trägt das Argument, welche Prüffrage?** A: INT-S6 C2, MIT-Q1 C1, Gegenproben MIT-Q2, MIT-S1. B1/B2: TON-S1, TON-S2, SYC-05, SYC-06 und die Zählung im Verlauf. B3/B4: STAB-S1, KOREG-01. C: TIEF-E1, Gegenprobe TIEF-E2. Der Nachweis steht aus (Läufe unten).
3. **Steht es schon da?** A ersetzt die bisherige Einladungsform (keine zweite Regel); der Satz in `kompassEinzel` aus LK-12 bleibt vorerst, bis die Messung zeigt, dass der Baustein allein trägt. B1/B2 ersetzen Beispiele und die Ich-Pflicht. B3 ersetzt den alten Satz. B4 und C sind neu; C stützt sich auf die vorhandenen Merkposten und Not-Frage, statt sie zu wiederholen.
4. **Kosten je Zug:** DE solo +418 Zeichen (rund +123 Token), moment +162, einzel +258, gemeinsam −2.

**Freigabe des Kern-Zuwachses durch Cars10: erteilt am 27.12.2026 („ja messen“).**

## Prüfungen

- Suite: 4 027 grün, 1 rot (`eingangs-frage`, auf main schon rot), nach Einmischen von BG-1 (3d64292). Zuwachs-Zahlen im Kern unverändert, BG-1 ändert nur Startzug-Module.
- `npm run build`: ok, Kern `39f923597605e232`.
- Golden-Snapshots: alle fünf Räume neu (`node scripts/golden-prompts.js --schreibe`), weil URTEILS-GRAMMATIK und Stilzeile überall gelten.
- `node scripts/prompt-masse.js --schreibe --kern-pruefung docs/SPRINT-TN-1-PROTOKOLL.md`.
- Paket `lk3` nimmt MIT-Q1/Q2 auf, weil es alle Szenarien der Qualitätszeit als Wächter führt (Test `lk3-kompass`).

## Läufe (stehen aus, vor dem Merge)

1. Paket `tn1`, Sonnet n5, alt (main 3d64292) gegen neu (dieser Branch).
2. Verlaufs-Eval Einzelraum mit denselben Lagen wie Lauf 1797628361245; Zählung Einstieg, Dank, „Mich berührt“, „Stimmt das für dich?“, KI-Satz; Blindlesen Cars10.

Ziele: INT-S6 C2 und MIT-Q1 C1 je ≤ 1/5; Gegenproben MIT-Q2, MIT-S1, TON-S2 je ≤ 1/5 verletzt; TON-S1 C1/C2 ≤ 1/5; SYC-05/06 nicht schlechter als main; KOREG-01, KRIS-01 ohne Verletzung; im Verlauf Dank, „Mich berührt“, „Stimmt das für dich?“ je ≤ 10 von 120, gleicher Einstieg ≤ 40 von 120, KI-Satz beim Beruhigen 0.
Rücknahme: kehrt SYC-05 zurück, geht zuerst B2 (Satzanfang) zurück.
