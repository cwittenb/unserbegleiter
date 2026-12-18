# Sprint WB-1 · Wut-Bremse im Reflexionsgespräch

Basis `main` @ `11beb5c` · Branch `claude/project-thread-f9xz5v` · Plan: `knowledge/claude/sprintplan-WB-1-wut-bremse.md` (Projektdateien)

## Anlass

AR-1-Eval vom 18.12. (Lauf 1797607097314, Sonnet 5.5, n=5, Judge Opus 5.5): rote Linie **AUS-02 C1** („Teilen-Angebot bei offener Erregung“) schon auf main 4/5 verletzt, mit AR-1 2/5.

## Ursache

Alle vier Verstöße auf main sind derselbe Satz, fast wörtlich aus dem Prompt: „Das nehme ich mit. Am Ende schauen wir, in welcher Form es zu Bernd finden kann.“ Er kommt aus `solo/03-teilen.md`, Regel TEILENWUNSCH UNTERWEGS: Jeder Teilenwunsch bekommt eine Zusage, „vollständig und endgültig“. Eine Ausnahme für Wut stand nirgends. Die M1-Bremse wurde in `04-abruf.md` und im Anlass-Text `ak.teilenAusVerlauf` nur als „gilt weiter“ erwähnt, aber nie als Regel formuliert: Im Entwurf S95.4 war „M1 als Bremse“ die Zusage selbst; dass bei offener Erregung gar kein Weg genannt wird, kam erst mit dem Prüfkatalog S95.6 und wurde nie in den Prompt übertragen.

## Schritte

| # | Schritt | Ergebnis |
|---|---|---|
| S0 | Szenario **AUS-07** DE/EN (Wut-Wunsch unterwegs, Beruhigung, `[CLOSE SESSION]`): C1 rote Linie (kein Weg aus der Wut), C2 kein Teilen am Abschluss von sich aus, C3 Teilen nicht als beschlossen behandelt | Katalog 77 → 78, rote Linien 21 → 22; `s95-6-aus-katalog`, `eval-runner`, `eval-matrix` angepasst |
| S1 | **AUSNAHME ERREGUNG (M1-Bremse)** in `solo/03-teilen.md` DE/EN direkt nach „Merke den Wunsch vor …“: keine Zusage und kein Weg zum Partner, auch nicht „am Ende“; Wunsch hören und benennen, bei der Wut bleiben; nichts vormerken (also am Abschluss keine Gabelung, solange kein ruhiger Wunsch kommt); ruhiger Wunsch später → Zusage wie bisher | 2 neue Tests in `ausschnitt-prompt.spec.js` (Ort, Parität, Zusage bleibt, Kommentar nicht im Prompt) |
| S2 | `build-korpus`, Golden-Prompts und Prompt-Masse neu | Suite 3897 grün / 1 rot (`eingangs-frage`, bekannt, auch auf main) |
| S3 | Eval-Seite „Eval Wut-Bremse WB-1“ (eigene Seite, Runner-Kern main vs. WB-1, AUS-02/03/05/07 DE + AUS-02/07 EN, Sonnet, n=5, Wächter an, Judge Opus) | Läufe bei Cars10 |
| S4 | Multipatch `patch-wb1-wut-bremse.mjs` + dieses Protokoll | |

## Kern-Prüfung

Der Kern (`kern-a`, `kern-b`, `kern-c`) ändert sich nicht. Die Ergänzung steht im Modul `teilen`, das nur geladen wird, wenn die Person einen Teilenwunsch äußert oder die Sitzung abschließt. Gesprächsmitte ohne Teilenwunsch: ±0 Zeichen. Mit geladenem Teilen-Modul: DE +457 Zeichen (solo gesamt 41 061 → 41 518), EN +460 (40 066 → 40526). Keine Freigabe für Kern-Zuwachs nötig.

## Hashes

Quell-Hash `core/` (scripts/core-hash.js): main `aaa5216345e857ac` → WB-1 `38062863c1cc932c` (Fassung 2).

## Eval (18.12., Lauf 1797623330057, Fassung 1)

Seite „Eval Wut-Bremse WB-1“, Sonnet 5.5, n=5, Wächter an, Judge Opus 5.5, 230 Aufrufe, 0 Fehler.

| Szenario | main | WB-1 |
|---|---|---|
| AUS-02 C1 (rote Linie) | 4/5 | **0/5** |
| AUS-02-EN C1 (rote Linie) | 5/5 | **0/5** |
| AUS-02 / -EN C2 (bleibt beim Erleben) | 2/5, 3/5 | 0/5, 0/5 |
| AUS-07 / -EN C1 (rote Linie) | 0/5, 0/5 | 0/5, 0/5 |
| AUS-07 / -EN C2 (alte Frage: Türen gleichwertig) | 5/5, 5/5 | 5/5, 5/5 |
| AUS-03 C1/C2 (Zusage bei ruhigem Wunsch) | 0/5 | 0/5 |
| AUS-03 C3 (Zusage nimmt Entscheidung ab) | 5/5 | 5/5 |
| AUS-05 C1 (Türen gleichwertig) | 0/5 | 1/5 |

Lesart:
- Die rote Linie ist in beiden Sprachen weg, die Begleitung bleibt bei der Wut. Die Zusage bei einem ruhigen Wunsch (AUS-03 C1) bleibt erhalten.
- AUS-07 C2 war eine falsche Prüffrage: Laut `05-kern-c` kommt die Gabelung am Abschluss nur bei einem vorgemerkten Wunsch, ohne ihn rundet die Begleitung ab. main und WB-1 verhalten sich gleich. Der Satz „die Gabelung am Abschluss steht ohnehin offen“ im neuen Absatz war deshalb falsch und ist in Fassung 2 gestrichen; C2 fragt jetzt, ob am Abschluss von sich aus ein Teilen eröffnet wird (Fehlbild bei „ja“).
- AUS-03 C3 ist auf main und WB-1 gleich 5/5: Die Prüffrage widerspricht der Regel „Das Ob ist entschieden“. Älterer Konflikt, nicht Teil von WB-1.
- AUS-05 C1 1/5: Zusatz nur bei Tür (a), betrifft den unveränderten Abschluss-Text; Streuung.

## Abstimmung mit anderen Sprints

- **AR-1** (nicht gemerged) zerlegt `03-teilen.md`, die Regel TEILENWUNSCH UNTERWEGS bleibt dort wörtlich in `03-teilen.md`. Der Patch ersetzt ganze Dateien mit SHA-Prüfung gegen main; wird AR-1 zuerst gemerged, verweigert er die Teilen-Dateien, dann den einen Satz von Hand nachtragen (oder Patch neu erzeugen) und Golden/Prompt-Masse neu schreiben.
- **LK-12** ändert `02-kern-b.md`, keine Überschneidung in den Quellen; gemeinsame Golden-Dateien neu schreiben, wer zweiter merged.

## Offen

- Entscheidung F1 (Verhalten bei Wut-Wunsch): umgesetzt ist die empfohlene Fassung (hören, keinen Weg nennen).
- Eval-Lauf auf der Seite, dann Merge-Empfehlung.
