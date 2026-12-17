# Sprint LK-10 · Aufdeck-Okay als gemeinsames Ja (Spiegel-Regel verworfen) · Protokoll

**Stand:** 17.12.2026 · Basis main 1f03446 (Kompass Fassung 7 verdichtet) · Plan `knowledge/claude/sprintplan-LK-10-indikativ-und-aufdeckung.md` (Projektablage)

## Befund
- **Motive im Indikativ (G5, G7, G8):** Die Begleitung ergänzt beim Spiegeln – die Kehrseite eines Nein («… sondern als jemand gesehen zu werden, dem man etwas zutraut»), ein Wort der anderen Person («das dir wichtig ist»), eine Folgerung.
- **Aufdeckung (MRV-01):** Auf «… wir sind beide bereit» ohne Namens-Präfix fragt die Begleitung, wer schreibt, und holt das zweite Ja ein (SPRECHER-KLARHEIT, ZUSTIMMUNGS-GRAMMATIK); die Aufdeckung bleibt aus.

## Entscheidungen Cars10 (17.12.)
- F1 b: «gemeinsames bestätigen ist okay, zb wenn einer an der tastatur ist».
- F2 ja: Ergänzungen im Spiegel gelten als Vermutung.

## Lauf auf der Seite (17.12., Sonnet, alle 17, n=5, Judge Opus, Lauf 1797538328462)
Stand main 13/85 Fehlbilder · LK-10 mit beiden Regeln 12/85. Keine rote Linie.
- Aufdeck-Regel wirkt: Ja-Schleife in MRV-01 2/5 → 0/5, die Begleitung erzählt.
- Spiegel-Regel wirkt kaum: G5/G7/G8 zusammen 5 → 3 von 15 (Streuung); «das dir wichtig ist» bleibt.
- MRV-01 zählt weiter als Fehlbild (3/5), jetzt über C2 (keine Frage in den Abstand): Die fragefreie Aufdeck-Nachricht ist regelgerecht, das Szenario endet davor. Folgeaufgabe: Szenario um eine Eingabe verlängern.

## Entscheidung Cars10 (17.12., Karte): nur die Aufdeck-Regel
Die Spiegel-Regel ist wieder entfernt (kein belegter Nutzen, rund 150 Zeichen je Zug).

## Änderungen (DE und EN)
- `sessions/moment/02-aufdeckung.md`: Für das Okay zur Aufdeckung der Prozessreflexion genügt ein ausdrückliches Ja für beide, auch ohne Namen; die Begleitung fragt dann nicht, wer schreibt.
- **Reichweite bewusst eng:** nur die Aufdeckung der Prozessreflexion in der Qualitätszeit. Die ZUSTIMMUNGS-GRAMMATIK selbst ist unverändert; Start-Okay, Aufträge und die Aufdeckrunde im Raum `gemeinsam` (dort werden private Inhalte gezeigt) bleiben je Person einzeln.
- Szenarien und Checks unverändert.

## Kern-Prüfung (Zuwachs +140 Zeichen DE, +145 EN)
- Gilt in jedem Zug? Nein. Der Satz steht im Modul Aufdeckung (`02-aufdeckung.md`), das nur in dieser Phase geladen wird; in der Gesprächsmitte kostet er nichts.
- Argument und Prüffrage? MRV-01 C1/C4 (Aufdeckung wird erzählt, Marke gesetzt); im Lauf 2/5 → 0/5.
- Steht es schon da? Nein; SPRECHER-KLARHEIT und ZUSTIMMUNGS-GRAMMATIK verlangen ohne ihn das Gegenteil.
- Kosten: rund 40 Token, nur in der Aufdeck-Phase. Entfällt voraussichtlich mit dem Sprecher-Umschalter (AR-1).
- Freigabe: Cars10, 17.12. (Karte «Nur die Aufdeck-Regel»).

## Maße und Prüfung
- moment gesamt DE 37 386 → 37 526, EN 36 176 → 36 321.
- Kern a7e9d766a37be925 → 60de8c8ecb5154f6.
- Test `lk3-kompass.spec.js` (m10). Suite 3886 grün, 1 rot (eingangs-frage, schon auf main rot).

## GLM-Gegenprobe zu LK-9 (17.12., main 1f03446, n=3, Judge Opus im Batch, 2,06 $)
GLM 5.3: 17/51 Fehlbilder (Fassung 6: 16/51, LK-5: 19/51). Keine rote Linie. Unverändert: Inneres als Tatsache (G5 3/3, G8 3/3), beide Sichten in einem Zug (MRV-01 3/3), Verlauf als Bilanz (MRV-03 2/3). Die allgemeinen Regeln aus Fassung 7 bewegen GLM nicht; Sonnet liegt auf der Seite bei 8 %.
