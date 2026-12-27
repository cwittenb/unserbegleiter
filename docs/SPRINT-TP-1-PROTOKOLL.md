# Sprint TP-1 · Testpaar-Bereitschaft

Datum: 27.12.2026 · Basis: `main` @ `46f4ef5` · Kern-Hash unverändert `5e297f52b8cf55ae`
Plan: `sprintplan-TP-1-testpaar-bereitschaft.md` (Projektablage)

## Ziel

Die vier Testlücken aus der Anleitung „Ein Paar einladen“ (16.12.) vor dem ersten Testpaar schließen: Verwaltungsseite, Person B durch die Oberfläche, echter Mailversand, Produktion.

## Ergebnis

| Lücke | Stand |
|---|---|
| 1 · Verwaltungsseite | geschlossen: `tests/e2e/tp1-admin-seite.spec.js` (6 Tests) |
| 2 · Beide Personen durch die Oberfläche | geschlossen: `tests/e2e/tp1-zwei-personen.spec.js` |
| 3 · Echter SMTP | Werkzeug bereit: `scripts/rauchtest-betrieb.mjs`, Lauf gegen Produktion steht aus (Freigabe) |
| 4 · Produktion | wie 3 |

## Änderungen

- `tests/fixtures/vollstack-welt.js` (neu): Worker in Miniflare, abgefangener Mailversand und Upstream, Cookie-Brücke je Browser, Laden von `admin.html` aus der Quelle.
- `tests/e2e/tp1-admin-seite.spec.js` (neu): ohne Token kein Aufruf; falsches Token ohne Karten; Code plus zwei Karten „Person A · …“/„Person B · …“ mit Links der Form `<origin>/#t=<token>`; der angezeigte Link löst sich beim Enroll in die richtige Rolle mit dem richtigen Namen ein und nur einmal; API-Basis mit Schrägstrich am Ende ergibt keinen doppelten; „Paare laden“ zeigt das neue Paar.
- `tests/e2e/tp1-zwei-personen.spec.js` (neu): Links aus der Verwaltungsseite; A und B je mit eigenem Cookie-Speicher durch den gebauten Client und die Adresspflicht; vergebene Adresse (A's) für B abgewiesen, ohne dass eine Code-Mail hinausgeht; `/api/me` nennt je Person sich und die andere; Regal-Freigabe von A ist während der Karenz für B nicht da, danach schon, und B's Startseite zeigt die Neu-Markierung (vorher leer); B liest A's Solo-Verlauf nicht; zweites Öffnen von B's Link in frischem Browser führt in den Wiedereinstieg, ohne Konto; Verwaltung zeigt danach „Anna ✓“ und „Bernd ✓“.
- `scripts/rauchtest-betrieb.mjs` (neu): prüft `/api/health`, `/api/betriebsbild`, `/api/mailtest`. Ohne `--senden` geht keine Mail hinaus (SMTP-Dialog bis RCPT). Token nur aus `ADMIN_TOKEN`, als Argument abgewiesen, nie in der Ausgabe. Legt nichts an, schreibt nichts.
- `tests/unit/tp1-rauchtest.spec.js` (neu, 13 Tests, ohne Netz) und `tests/worker/tp1-rauchtest-worker.spec.js` (neu, 3 Tests gegen den echten Worker).
- `platforms/cloudflare/pages/admin.html`: Der Abschnitt Betriebsbild holte `bbGo`, `bbMsg`, `bbOut` nicht per `$()`, sondern verließ sich auf die benannten Fenster-Globale des Browsers. In echten Browsern funktioniert das, in der Testumgebung nicht, und es ist der einzige Abschnitt der Seite, der so gebaut war. Jetzt ausdrücklich geholt wie überall sonst. Kein Verhaltensunterschied im Browser.
- `tests/e2e/pages-vollstack.spec.js`: siehe Befund 1.

## Befunde

1. **Der bestehende Vollstack-Test ging still an der Adresspflicht vorbei.** Schritt 3b stand unter `if (pflicht())` direkt nach dem Erscheinen der Startseite. Die Pflicht erscheint aber erst einen Zug später, der Block lief nie. Wäre er gelaufen, wäre er gescheitert: Ohne `EMAIL_KEY` in den Bindungen scheitert jede Bestätigung. Korrigiert: `EMAIL_KEY` gesetzt, auf die Pflicht wird gewartet, der Block läuft immer. Test grün.
2. **Vorbestehend rot auf `main`, nicht Teil dieses Sprints:** `tests/unit/eingangs-frage.spec.js` › „Eval-Artefakt: … Antwort nirgends im Klartext“. Das Eval-Artefakt enthält Kommentare aus dem Kern mit dem Wort, das der Test dort verbietet (u. a. aus WB-2 und BG-1). Auf sauberem `main` @ `46f4ef5` ebenso rot.
3. Sichtbar geworden: Die Adresspflicht legt sich erst nach der Startseite darüber. Kein Fehler, nur zur Kenntnis.

## Tests

- Neu: 6 + 1 + 13 + 3 = 23 Tests, alle grün.
- Voller Lauf: 4052 von 4053 grün (355 Dateien), die eine rote ist Befund 2.
- Build grün, Kern-Hash vorher und nachher `5e297f52b8cf55ae`.

## Offen (braucht Freigabe von Cars10)

1. `ADMIN_TOKEN=… node scripts/rauchtest-betrieb.mjs --basis https://de.roomfortwo.app --an <eigene Adresse>` (verschickt nichts).
2. Dasselbe mit `--senden` (eine echte Testmail).
3. Trockenlauf mit einem echten Testpaar auf zwei Geräten.
