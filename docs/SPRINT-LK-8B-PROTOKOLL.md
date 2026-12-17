# Sprint LK-8 Teil 2 · Nachbesserung für alle Modelle (Kompass Fassung 7) · Protokoll

**Stand:** 17.12.2026 · Basis main 5de6088 (LK-8 Teil 1) · Plan `knowledge/claude/sprintplan-LK-8-glm-zweitweg.md`

## Anlass
- GLM-Nachmessung auf Fassung 6 (LK-8 S2): GLM 5.3 16/51, GLM 5.4 16/51, Sonnet (LK-6) 9/51. GLM-Sorten: Inneres als Tatsache, Verlauf als Bilanz (MRV-03), Zeugin aus der Notiz (PROT-02), beide Sichten in einem Satz (MRV-01), bei 5.4 eine Sicht als richtig markiert (G2).
- Blindvergleich Runde 3: Notizen Cars10 zu Körperfrage, Anschlusspunkt, Zielrichtung, Zustimmung, Pacing, Benennen.

## Entscheidungen Cars10 (17.12.)
- F2: nur allgemeine Regeln, kein GLM-Sonderprompt.
- F4: GLM 5.3 bleibt Zweitweg-Kandidat, 5.4 nicht weiter.
- F5 a: Bei der bleiben, bei der sich gerade etwas bewegt; die andere bekommt einen Satz, dass sie gleich dran ist. Gilt, wenn sich eine öffnet (BV-12: Anna öffnet sich, Bernd fragt nach). Sind beide im Schutz (INT-G2), bleibt es beim Nebeneinanderlegen; der Check INT-G2 C1 bleibt deshalb unverändert.
- F6: Nach klar benanntem Gefühl eher zum Wunsch oder Ziel; nur in der Qualitätszeit (der Kompass gilt nur dort).

## Änderungen (DE und EN)
**Kompass (Fassung 7), `bausteine/wissen/kompass.md`:**
- Körperfrage nur an beide und nur bei noch unklarem Gefühl; bei klarem, schwerem Gefühl das Dahinterliegende erkunden (BV-03, BV-08).
- Beide geschützt: keine Sicht als richtig oder unbegründet markieren (G2, G9); danach ein Anschluss, übersetzen oder weiterführende Frage, nicht beim Nebeneinander stehen bleiben (BV-11).
- Jemand öffnet sich: bei ihr bleiben, solange sich etwas bewegt; der anderen ein Satz, dass sie gleich dran ist; wer warten musste, wird erst abgeholt, dann gefragt (BV-11, BV-12, F5 a).
- Nach klar benanntem Gefühl führt die nächste Frage eher zum Wunsch oder Ziel (BV-04, BV-06, BV-09, F6).
- Gefühl und indirekt Anklingendes benennen, als Angebot; bei schwerer Antwort ein, zwei Beispiele in der Frage (BV-02, BV-05, BV-07).
- Ich-Sicht: auch was jemand will, nur mit vielleicht und Rückfrage (G5, G8). Ohne Beispielsatz und Anführung (Echo-Regel PRV-11.1, Test).

**Qualitätszeit (`sessions/moment`):**
- `00-kern-a.md` KEIN ZEUGE: gilt auch für Vorhaben und Zusammenfassungen im Kontext (PROT-02).
- `02-aufdeckung.md`: jede Sicht in einem eigenen Satz, nicht mit „während" (MRV-01); auch später und zum Schluss keine Bilanz der Entwicklung (MRV-03).
- `03-kern-b.md` Akt 2: vor dem Einstieg in ein Thema kurz fragen, ob es für beide jetzt passt (BV-11).

Nicht übernommen: „Lautwerden" statt „Schreien" (einzelne Wortwahl, keine Regel).

## Maße und Prüfung
- moment DE 37 391 → 38 607 Zeichen, EN 36 259 → 37 415 (Sperrklinke neu geschrieben).
- Kern 82656fe5e93d98d8 → 8f9d93dd392f98cf.
- Tests: `lk3-kompass.spec.js` Fassung 7 (f7) und Qualitätszeit (m8), `prv11-2` Anker G1/G2 nachgezogen. Suite 3884 grün, 1 rot (eingangs-frage, schon auf main rot).

## S4 · Gegenprobe (bei Cars10, lokal, vom Branch)
```
git fetch && git checkout sprint/lk8b-nachbesserung
node scripts/modellvergleich.js --paket lk3 --nur B,D --n 3 --ordner lk8b --judge-batch
```
Alle 17 Szenarien, weil der Kompass überall in der Qualitätszeit wirkt. Schätzung rund 4,10 $ mit Judge im Batch. Ziel: Sonnet ≤ 9/51, GLM deutlich unter 16/51, keine rote Linie.
