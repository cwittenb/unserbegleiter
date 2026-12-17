# Sprint LK-11 · Kompass in Bausteine

Stand 17.12.2026 · Basis `main @ e4b0435` (LK-10) · Plan: `knowledge/claude/sprintplan-LK-11-kompass-bausteine.md` · Freigabe Cars10 17.12.

## Ergebnis

Der Kompass der Qualitätszeit ist in elf einzeln ladbare Bausteine zerlegt. Der Prompt ist zeichengleich geblieben (Golden-Prompts und Maße ohne Diff). Der Build-Hash wechselt von 60de8c8e auf aaa52163, weil der Quelltext der Bausteine anders gegliedert ist, nicht weil sich der Prompt ändert. Damit kann ein späterer Lage-Router einzelne Gesten laden, und der Einzelraum (LK-12) kann Lesung und Ich-Sicht ohne die Paar-Gesten übernehmen.

## Messung je Zug (main = nach LK-11, DE, ohne Kommentare)

| Phase | Kern | Modul | Summe |
|---|---|---|---|
| Start (Ankommen und Aufdeckung geladen) | 26 702 | 5 955 | 32 657 |
| nach dem Ankommen, vor der Aufdeckung | 26 702 | 4 305 | 31 007 |
| Gesprächsmitte | 26 702 | 0 | 26 702 |
| Abschluss | 26 702 | 4 869 | 31 571 |

Der Kompass hat 3 715 Zeichen und steht im Kern.

## Bausteine (`core/korpus/{de,en}/bausteine/wissen/`)

| Baustein | Inhalt | Zeichen DE | Raum |
|---|---|---|---|
| `kompassLesung` | Richtung, Haltung (1), Bedürfnis (2) | 786 | raumunabhängig |
| `kompassAdressat` | Wem der Zug gilt (3), einander zuwenden, „Daraus die Geste." | 520 | Paar |
| `gesteOhneBoden` | Halt geben | 294 | bleibt immer im Kern |
| `gesteGeschuetzt` | würdigen, nebeneinanderlegen | 275 | Paar |
| `gesteOeffnet` | bei ihr bleiben, vertiefen, erkunden | 352 | Paar |
| `gesteVerhakt` | umdeuten, Muster zeigen | 149 | Paar |
| `gesteOffen` | gemeinsames Bild, verabreden | 179 | Paar |
| `gesteGemeinsam` | Wahl nach etwas Gemeinsamem | 249 | Paar |
| `kompassSpiegeln` | Spiegeln nach Lage, Benennen | 430 | raumunabhängig |
| `kompassIchSicht` | Inneres nie als Tatsache | 318 | raumunabhängig |
| `kompassFehlbilder` | drei Fehlbilder | 108 | raumunabhängig |

`wissen/kompass.md` enthält nur noch die Überschrift und die Zusammensetzung in der bisherigen Reihenfolge.

## Befund: phasenweise spart nur am Rand

Die Gesprächsmitte hat keine Phase; dort wird jede Geste gebraucht, solange nichts die Lage liest. Ein Gesten-Modul, das an Start und Abschluss fehlt, würde dort rund 930 Zeichen (3 %) sparen. Ob das gebaut wird, entscheidet Cars10 (Plan F1); es ist nicht Teil dieses Patches. Der Schritt in der Mitte braucht den Lage-Router (Architektur-Übersicht, Stufe 2).

## Kern-Prüfung

Der Kern wächst nicht: Text und Länge sind gleich (Hash der Golden-Prompts unverändert). Eine Freigabe für Kern-Zuwachs ist nicht nötig.

## Weitere Änderungen

- **Szenario MRV-01 (DE/EN), Version 6:** eine vierte Eingabe („Anna: Hm. Bernd: Ja, okay."). Die fragefreie Aufdeck-Nachricht mit der Marke ist regelgerecht; die Frage in die Differenz folgt im nächsten Zug, den C2 bisher nicht sah (Befund LK-10: 3 von 5 Fehlbildern waren dieses Artefakt). C2 sagt jetzt ausdrücklich, dass die Frage nach der Marke kommen darf.
- **`docs/modellentscheidung.md` §9:** Stand nach LK-8 bis LK-10 nachgetragen (GLM 5.3 17/51 auf main, GLM 5.4 nicht weiter, Bedingung 3 offen); die Entscheidung ist abgeschlossen.

## Tests

- Neu: `tests/unit/lk11-kompass-bausteine.spec.js` (Teile vorhanden DE/EN, Zusammensetzung zeichengleich, `kompass.md` ohne eigenen Regeltext, „Ohne Boden" im Kern in Start, Mitte und Abschluss).
- Golden: `prompts-{de,en}.json` und `prompt-masse-{de,en}.json` unverändert.
- Suite: siehe Abnahme unten.

## Abnahme

- Suite auf frischem Klon nach dem Patch: 3 894 grün, 1 rot (`eingangs-frage`, schon auf main rot).
- Build: Kern aaa5216345e857ac.
- Angepasst: `core/korpus/{de,en}/bausteine.js` (Schlüsselliste), `tests/unit/prv11-2-gemeinsamer-raum.spec.js` (liest den gebauten Baustein statt der Datei).
