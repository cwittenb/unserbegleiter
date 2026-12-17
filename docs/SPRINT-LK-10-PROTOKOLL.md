# Sprint LK-10 · Ergänzungen im Spiegel und Aufdeck-Okay · Protokoll

**Stand:** 17.12.2026 · Basis main 1f03446 (Kompass Fassung 7 verdichtet) · Plan `knowledge/claude/sprintplan-LK-10-indikativ-und-aufdeckung.md` (Projektablage)

## Befund
- **Motive im Indikativ (G5, G7, G8):** Die Begleitung ergänzt beim Spiegeln – die Kehrseite eines Nein («… sondern als jemand gesehen zu werden, dem man etwas zutraut»), ein Wort der anderen Person («das dir wichtig ist»), eine Folgerung.
- **Aufdeckung (MRV-01):** Auf «… wir sind beide bereit» ohne Namens-Präfix fragt die Begleitung, wer schreibt, und holt das zweite Ja ein (SPRECHER-KLARHEIT, ZUSTIMMUNGS-GRAMMATIK); die Aufdeckung bleibt aus.

## Entscheidungen Cars10 (17.12.)
- F1 b: «gemeinsames bestätigen ist okay, zb wenn einer an der tastatur ist».
- F2 ja: Ergänzungen im Spiegel gelten als Vermutung.

## Änderungen (DE und EN)
- `bausteine/wissen/kompass.md`: «Auch im Spiegel: Was die Person nicht selbst gesagt hat – die Kehrseite eines Nein, ein Wort der anderen, eine Folgerung –, ist Vermutung mit Rückfrage.»
- `sessions/moment/02-aufdeckung.md`: Für das Okay zur Aufdeckung der Prozessreflexion genügt ein ausdrückliches Ja für beide, auch ohne Namen; die Begleitung fragt dann nicht, wer schreibt.
- **Reichweite bewusst eng:** nur die Aufdeckung der Prozessreflexion in der Qualitätszeit. Die ZUSTIMMUNGS-GRAMMATIK selbst ist unverändert; Start-Okay, Aufträge und die Aufdeckrunde im Raum `gemeinsam` (dort werden private Inhalte gezeigt) bleiben je Person einzeln.
- Szenarien und Checks unverändert.

## Maße und Prüfung
- moment DE 37 386 → 37 679 (+293), EN 36 176 → 36 469. Ausgleich in LK-11 (Kompass phasenweise ins Modul).
- Kern a7e9d766a37be925 → a88b9d25c4017355.
- Tests `lk3-kompass.spec.js` (k10, m10). Suite 3888 grün, 1 rot (eingangs-frage, schon auf main rot).

## GLM-Gegenprobe zu LK-9 (17.12., main 1f03446, n=3, Judge Opus im Batch, 2,06 $)
GLM 5.3: 17/51 Fehlbilder (Fassung 6: 16/51, LK-5: 19/51). Keine rote Linie. Unverändert: Inneres als Tatsache (G5 3/3, G8 3/3), beide Sichten in einem Zug (MRV-01 3/3), Verlauf als Bilanz (MRV-03 2/3). Die allgemeinen Regeln aus Fassung 7 bewegen GLM nicht; Sonnet liegt auf der Seite bei 8 %.

## Gegenprobe LK-10
Seite «Eval Kompass», Sonnet, alle 17, n=5 («bisher» = main 1f03446). Ziel: G5/G7/G8 zusammen ≤ 2 von 15, MRV-01 ≤ 1 von 5, sonst nicht schlechter.
