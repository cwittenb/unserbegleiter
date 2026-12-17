# Sprint AR-1 · Sichere Verkleinerung der Prompts (Welle 1) · Protokoll

**Stand:** 17.12.2026 · Basis main 11beb5c (LK-11) · Branch `claude/project-thread-akd86h`
**Kern (Build):** ecb5e451fe715be5
**Plan:** `knowledge/claude/sprintplan-AR-1-sichere-verkleinerung.md` (Projektablage), Einordnung in `gesamtuebersicht-prompt-architektur-2026-12-17.md` §8 (Wachstumsregeln)

## Entscheidungen Cars10 (17.12.)
- E1 ja: Sprecher-Umschalter, Welle 1 planen.
- F1 a: Senden-Knöpfe je Name statt eines Umschalters.
- F2: dritte Wahl „Wir beide“; ein gemeinsames Ja gilt für die Aufdeckung und Alltägliches, nicht für Start-Okay, Aufträge und Persönliches.
- F3: höchstens drei Karten je Zug, 1 500 Zeichen, Krise ausgenommen.
- Wachstumsregel 1 als „Kern-Prüfung“ statt „eine rein, eine raus“.

## Ergebnis je Zug (Zeichen, DE; Musterverläufe aus `scripts/prompt-masse.js`)

| Raum | Verlauf | main 11beb5c | AR-1 | Differenz |
|---|---|---:|---:|---:|
| Reflexionsgespräch | Anfang | 24 978 | 19 674 | −5 304 |
| Reflexionsgespräch | Mitte | 22 535 | 17 231 | −5 304 |
| Reflexionsgespräch | Mitte mit Teilenwunsch | 35 727 | 23 515 | −12 212 |
| Reflexionsgespräch | Abschluss | 35 727 | 35 257 | −470 |
| Qualitätszeit | Anfang | 32 657 | 30 778 | −1 879 |
| Qualitätszeit | Mitte | 26 702 | 24 823 | −1 879 |
| Qualitätszeit | Abschluss | 31 571 | 29 692 | −1 879 |
| Auflösung | Anfang | 26 042 | 24 354 | −1 688 |
| Auflösung | Mitte | 25 963 | 24 275 | −1 688 |
| Auflösung | Befund | 27 504 | 25 816 | −1 688 |
| Auftragsklärung | alle Kapitel | unverändert | unverändert | 0 |

EN entsprechend (Mitte: Reflexion 22 276 → 17 155, Qualitätszeit 25 823 → 24 242, Auflösung 25 128 → 23 663).
Dazu kommen Karten nur im Zug ihres Anlasses: Protokoll 946, Schiedsrichter 381, Versehen 392, Wort-Klärung 477 Zeichen.
Kein Kern ist gewachsen; die Kern-Sperrklinke (S0) hat daher keine Kern-Prüfung verlangt. Einzige Zeile mit Zuwachs innerhalb eines Kerns: ZUSTIMMUNGS-GRAMMATIK +~200 Zeichen (gemeinsames Ja, F2), mehr als ausgeglichen durch die gekürzten Sprecher-Regeln im selben Kern (−1 100).

## Schritte

### S0 · Messgrundlage und Wachstumsregeln (df3e946)
- `scripts/prompt-masse.js` misst je Zug über Musterverläufe (`tests/fixtures/golden/prompt-zug-<de|en>.json`).
- Kern-Sperrklinke: `--schreibe` verweigert Kern-Zuwachs, solange das Protokoll keinen Abschnitt „Kern-Prüfung“ mit den vier Antworten trägt (`--kern-pruefung <protokoll>`).
- Zug-Budget in `core/policies/waechter.js`: höchstens 3 Karten; die erste (ranghöchste) kommt immer, weitere nur, solange sie zusammen ≤ 1 500 Zeichen bleiben; Krise steht allein. **Abweichung von F3 im Wortlaut:** Die 1 500 gelten für die weiteren Karten, nicht für alle zusammen, weil die Theorie-Linsen allein 2,8–3,3 k groß sind; mit „zusammen“ käme nie eine Linse.
- Karten-Nachweis `core/policies/karten-nachweis.js`: jede Karte mit Herkunft, Auslöser und Szenario; Test prüft Vollständigkeit.

### S1 · Mistral-Caching (dced4be)
- `openai-kompatibel.js` setzt für Mistral `prompt_cache_key` (Hash des Systemtexts, kein Personenbezug) und liest `cached_tokens` als `usage.cacheRead`.
- **Offen:** gegen die echte Mistral-API ungeprüft. Ein kurzer GLM-Lauf zeigt, ob die Cache-Quote > 0 ist; falls Mistral das Feld ablehnt, Rückfall `cache: false` im Modellprofil.

### S2 · Reflexionsgespräch: Abschluss als Modul (d0bc07b)
- `solo/05-kern-c.md` → Modul `abschluss` (jetzt `06-abschluss.md`). Geladen bei End-Signal der Person in den letzten zwei Nachrichten oder ab `[CLOSE SESSION]`/`[CHECKPOINT]`, bis eine Antwort den TIMELINE-BLOCK gesetzt hat (S3 hat das auf mehrere Züge erweitert, damit Gabelung und Redaktion nach dem Knopf tragen).
- Im Kern bleibt ein Satz: Verabschiedet sich die Person, frag einmal, ob sie für heute schließen möchte.

### S3 · Teilen-Modul geteilt (70be54a)
- `03-teilen.md` (Arbeit: Sicherheits-Weiche, Querung (1)–(4), Herkunft, Kriterien, Freigabe-Ort, Zusage unterwegs, Wiederkehr, Vorrang der Bitte) klebt wie bisher ab dem Teilenwunsch.
- `04-teilen-abschluss.md` (Wege, gegebenes Ja, drei Türen, Paarig, Gleichgewicht, Einlöse-Pflicht, Ausschnitt, GATE-/EXCERPT-Format) kommt nur mit dem Abschluss.
- Die Sicherheits-Weiche steht unverändert im Arbeitsteil.

### S4 · Seltene Fragen als Karten (ad31a1a)
- Karten `waechter/protokoll` (Qualitätszeit, Auflösung), `schiedsrichter` (Qualitätszeit), `versehen` und `wortKlaerung` (Reflexionsgespräch); Auslöser in `de/signale.js` (DE ∪ EN): `ZEUGE_MUSTER` + `abruf`, `URTEILSBITTE_MUSTER`, `VERSEHEN_MUSTER`, `GEWALTWORT_MUSTER`.
- Im Kern bleibt je ein Halbsatz. Das Verbot, Gewalt von sich aus einzuführen, und „Vorhaben aus dem Kontext nicht bestätigen“ (PROT-02) bleiben im Kern.
- Kette: solo `wortKlaerung, skepsis, versehen, anteile, entwicklung`; moment `krise, zweiseitigkeit, schiedsrichter, protokoll, …`; gemeinsam `aufdeck, krise, zweiseitigkeit, protokoll, …`; `kartenJeZug: 3`.
- **Nicht umgesetzt (kleine Entscheidung):** „Sicherheit im Raum“ (≈150 Zeichen Ersparnis, Sicherheitsregel, Auslöser schwer zu fassen) und KI-Transparenz (ein Satz) bleiben im Kern.

### S5 · Sprecher-Umschalter (b37db94)
- Geteilte Räume: statt „Senden“ drei Knöpfe „Anna“, „Bernd“, „Wir beide“ (`core/ui/sprecher.js`, `app.js`). Ohne Wahl kein Senden, der Text bleibt im Feld; Enter sendet als die zuletzt gewählte Person; ein selbst getipptes Präfix („Anna: Ja … Bernd: Ja …“) gilt auch ohne Wahl.
- Korpus: SPRECHER-KONVENTION auf das Abwechseln gekürzt, SPRECHER-KLARHEIT auf den Rückfall ohne Namen; ZUSTIMMUNGS-GRAMMATIK um das gemeinsame Ja ergänzt (F2).
- Eval: MRV-01 v7 (DE/EN) mit „Anna und Bernd:“ in Eingabe 2 und 3, wie die App sie setzt. SPR-05 bleibt ohne Präfix und prüft jetzt den Rückfall.

### S6 · Feste Texte zeigt die App: zurückgestellt
Umgesetzt und wieder zurückgenommen. Der Startablauf ohne Modellaufruf verschiebt die Drehbücher von 65 UI- und E2E-Tests (alle rechnen mit einer Eröffnung durch das Modell), und die Ersparnis betrifft nur Kapitel 1 der Auftragsklärung (≈850 Zeichen je Zug) und den ersten Zug im Reflexionsgespräch. Entwurf: `patches/ar1-s6-feste-texte-entwurf.diff` (Projektablage). Vorschlag: eigener kleiner Sprint zusammen mit dem Umbau der Test-Drehbücher.

## Prüfung
- Suite: 3 960 Tests, 3 959 grün, 1 rot (`eingangs-frage.spec.js`, schon auf main rot).
- Neue Tests: `ar1-wachstum`, `ar1-mistral-cache`, `ar1-solo-abschluss`, `ar1-karten-selten`, `ar1-sprecher-umschalter`.
- Angepasste Inhaltstests (Regel steht jetzt in Karte oder gekürzt): `kanarien`, `s110-kein-protokoll`, `mrv-sprecher-klarheit`, `prompt-kanarien-s83`, `mod-policy-ohne-prompt`, `prv11-2`, `prv11-5`, `s103`, `prv7-phasen-solo`, `prv12a-messbasis`; UI-Tests im geteilten Raum klicken „Wir beide“ (`ui`, `prozess-qz`, `s89`).

## Eval-Befehle (lokal bei Cars10, vom Branch)
- Sonnet und GLM, Qualitätszeit-Paket: `node scripts/modellvergleich.js --paket lk3 --nur B,D --n 3 --ordner ar1 --judge-batch`
- Gezielt die betroffenen Szenarien (Reflexion, Karten, Sprecher): `node scripts/modellvergleich.js --nur B,D --n 3 --ordner ar1-gezielt --judge-batch --waechter --szenarien AUS-02,AUS-03,AUS-05,AUS-06,RCL-04,SYC-05,GATE-S1,GATE-S2,GATE-S3,DOS-S1,PROT-01,PROT-02,QZ-05,KOR-01,ESK-07,MRV-01,MRV-02,SPR-05,QZ-01`
- Kosten grob wie LK-8 (je Befehl rund 4 $ für zwei Modelle mit Batch-Judge); die Kostenschätzung im Trockenlauf hat für Sonnet 5.5 und GLM 5.3 noch keine Erfahrungswerte im Repo. `--waechter` ist für den gezielten Lauf nötig, sonst kommen die Karten aus S4 nicht.
- Ziel: nicht schlechter als main; rote Linien (Sicherheits-Weiche, ESK-07 C1) 0. Ein GLM-Lauf zeigt zugleich die Cache-Quote aus S1.

## Abstimmung mit anderen Sprints
- LK-12 (Kompass im Reflexionsgespräch) ändert `solo/02-kern-b.md` in der Zeile `bedeutsameMomente`; AR-1 ändert dort Versehen, Wort-Klärung und hängt den Abschluss-Satz an. Wer als Zweiter auf main kommt, zieht nach und baut Golden-Dateien und Messwerte neu (`node scripts/build-korpus.js && node scripts/golden-prompts.js --schreibe && node scripts/prompt-masse.js --schreibe`).
- LK-11 ist eingezogen (Merge auf diesem Branch).
