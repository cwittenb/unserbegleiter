// Deutsches Wörterbuch (Referenzsprache). Flache Schlüssel, Platzhalter in {…}.
// Enthält NUR UI-Chrome. Korpus (Prompts, Steuertexte, Kernwetten-Inhalte,
// Kontext-Bauer) lebt in core/prompts/prompts.de.js und Freunden.

export const de = {
  // Allgemein
  "allg.marke": "raumzuzweit",
  // D12-2 · Paar-Signatur in der Kopfzeile (Design Turn 27, §1): eigener Name zuerst.
  "allg.signatur": "{ich} & {partner}",
  "allg.hallo": "Hallo {name}",
  "allg.zurueck": "← Zurück",
  "allg.weiter": "Weiter",
  "allg.fertig": "Fertig",
  "allg.freigeben": "Freigeben",
  "allg.nochNicht": "Noch nicht",
  "scale.ok": "Übernehmen",
  "allg.von": "von {name}",
  "allg.arbeitet": "einen Moment …",

  // Startübersicht
  "start.hallo": "Schön, dass du da bist, {name}.",
  "start.intro": "Zwei Räume, eine einfache Regel: Was bei dir bleibt, bleibt bei dir — geteilt wird nur, was du ausdrücklich freigibst.",
  "start.meinSub": "Hier begleite ich dich. Zum Reflektieren, zum Sortieren, Üben und Ablegen. Nichts von hier erreicht {partner}, außer du gibst es frei.",
  "start.teilSub": "Euer Raum für eure gemeinsame Zeit. Austausch, Begegnung, Reflexion — und zum Lesen, was einer von euch lesbar gemacht hat.",
  // D2 · Startscreen als Zweiteilung (Design Turn 17a/b; Texte lt. Handoff)
  "start.capsMein": "Raum für mich",
  "start.capsTeil": "Raum für uns",
  "start.betreteMein": "Deinen Raum betreten",
  "start.betreteTeil": "Euren Raum betreten",
  "start.teilTitel": "Eure gemeinsame Zeit.",
  "weg.badge": "Wegweiser",
  "weg.fuss": "tippen zum Schließen",
  // T2i/§3.7 · Eigene Adresse für die Badge-Beschriftung. Vorher liehen sich
  // die Vorräume und der Chat dafür start.capsMein/capsTeil — änderte die
  // Startseite ihr Label, wanderten stillschweigend drei Badges mit.
  "weg.badgeMein": "Raum für mich",
  "weg.badgeTeil": "Raum für uns",
  // T2k/K7 · Einmalige Erklärung, was das Zeichen bedeutet. Steht IM Panel
  // der Startseite (nicht auf der Zone): wer es öffnet, hat den Wegweiser
  // schon gefunden und lernt nur noch, dass es ihn überall gibt.
  "weg.hinweisStart": "Wo immer du das Wegweiser-Schild siehst, findest du einen Vorschlag für den nächsten Schritt.",
  // T2i · Wegweiser IM Gespräch. Stufen nach der Prioritätskette der
  // Haltungs-Charta: 1 Sicherheit · 2 Stabilität · 3 Kontakt · 4 Deutung.
  "weg.chatVertraulich": "Was hier steht, bleibt bei dir. {partner} sieht nichts davon, außer du gibst es frei.",
  "weg.chatGemeinsam": "Ihr seid hier zu zweit. Was geschrieben wird, lest ihr beide.",
  "weg.chatPause": "Du kannst jederzeit aufhören — dein Stand bleibt stehen.",
  "weg.chatPauseTeil": "Ihr könnt jederzeit aufhören — euer Stand bleibt stehen.",
  "weg.chatPauseAbschluss": "Du kannst jederzeit aufhören — der Verlauf bleibt. Wenn es sich rund anfühlt, schließt du unten ab.",
  "weg.chatPauseAbschlussTeil": "Ihr könnt jederzeit aufhören — der Verlauf bleibt. Wenn es sich rund anfühlt, schließt ihr unten ab.",
  "weg.chatKapitel": "Kapitel {n} von {m}. Du kannst jederzeit pausieren, dein Stand bleibt stehen.",
  "weg.chatTeilen": "Magst du etwas davon weitergeben? Ich helfe dir bei der Formulierung — frei ist es erst mit deinem Häkchen.",
  "weg.chatFreigabe": "Am Ende entscheidest du, was von hier zu {partner} geht. Vorher geht nichts.",
  "weg.chatQzRahmen": "Diese Zeit gehört euch. Ich halte nur den Rahmen und frage nach — entscheiden tut ihr.",
  "weg.chatBefund": "Am Ende steht ein gemeinsamer Befund. Ihr müsst euch dafür nicht einig werden.",
  "weg.chatAufdeck": "Aufgedeckt wird gemeinsam — erzählt, nicht abgelesen. Zahlen bleiben, wo sie sind.",
  // U3b/§4.4 · Die Anleitung stand über der Liste und war nach dem ersten
  // Wisch verschwunden. Im Wegweiser bleibt sie erreichbar.
  "weg.auswahlHalten": "Tippen wählt eine Stelle aus. Gedrückthalten nimmt alles bis dorthin mit — mit Tastatur: Umschalt und Eingabe.",
  "ausschnitt.ariaPaar": "Antwort auf: {frage}",
  // U5/§5.2 · Der Ablauf hatte keinen sichtbaren Fortschritt. Statt eines
  // Steppers fuehrt das Zonen-Label ueber dem Feld durch die zwei Schritte.
  "rec.labelAdresse": "Deine Adresse",
  "rec.labelCode": "Der Code aus der E-Mail",
  // D3 · Vorraum-Zonen (Design Turn 17c/d)
  // S114.1 · Der Titel nennt jetzt, WESSEN Raum das ist. Der alte,
  // gemeinsame Schluessel zone.raum ist damit ohne Aufrufer und entfernt
  // (S113-Waechter: keine toten Schluessel).
  "zone.raumMein": "Raum für dich.",
  "zone.raumTeil": "Raum für euch.",
  "zone.regal": "Das Regal.",
  // D4 · Chat ohne Blasen (Design 17e)
  "chat.begleitung": "Begleitung",

  // Mein Raum
  // S114.2 · Ohne Platzhalter: der Text nennt den Partner nicht mehr.
  "mein.intro": "Dieser Raum ist ein geschützter Raum nur für dich. Hier begleite ich nur dich. Wenn du magst, kannst du Erfahrungen aus diesem Raum teilen — ich unterstütze dich dabei. Nimm dir die Zeit, die du brauchst.",
  "mein.solo": "Reflexionsgespräch beginnen",
  // S99.1 · Eine laufende Reflexion sagt das auch (Muster mein.einzelWeiter,
  // teil.momentWeiter, teil.gemeinsamWeiter).
  "mein.soloWeiter": "Reflexionsgespräch fortsetzen",
  "mein.einzel": "Auftragsklärung beginnen",
  "mein.einzelWeiter": "Auftragsklärung fortsetzen",
  "mein.zeitleiste": "Meine Zeitleiste",
  "mein.mess": "Prozessreflexion",
  "mein.einzelSub": "Wo wünschst du dir Entwicklung — und wohin darf ich euch begleiten?",
  // S109 · "eure Nähe" war die alte Frage (closeness). Jetzt: das Dritte.
  "mein.messSub": "Ein kurzer, verdeckter Blick auf euer Beziehungswesen und eure Themen — aufgedeckt wird gemeinsam.",
  "mein.gruppeRegale": "Mein Weg.",
  // Gemeinsamer Raum
  "teil.intro": "Oben der Raum für eure gemeinsame Zeit. Unten das Wissen — was ihr aus eurem Raum mit dem anderen teilt und welche Themen ihr im Fokus habt.",
  "teil.gruppeRegale": "Euer gemeinsamer Boden.",
  "teil.moment": "Qualitätszeit beginnen",
  "teil.momentWeiter": "Qualitätszeit fortsetzen",
  "chat.abschliessen": "Session abschließen",
  // S99.2 · Der Abschluss ist unumkehrbar (Composer weg, Session beendet,
  // kein Wiederoeffnen). Die Rueckfrage steht als Zeile an der Schreibkante —
  // kein schwebender Behaelter (U7: aus dem Dialog wird ein Ort).
  "chat.abschliessenFrage": "Danach kannst du hier nicht mehr schreiben.",
  // S105.5 · Steht die Gabelung offen, ist ein erneuter Druck KEIN zweiter
  // Abschlussversuch, sondern die Antwort darauf: die dritte Tür.
  "chat.abschliessenOhneTeilen": "Ohne Teilen abschließen",
  "chat.abschliessenJa": "Abschließen",
  "chat.abschliessenNein": "Zurück",
  "momente.intro": "Euer geteilter Zeitstrahl: die Protokolle eurer Sessions zu zweit — zum Nachlesen als Erinnerung.",
  "momente.leer": "Noch keine gemeinsamen Momente — nach eurer ersten Qualitätszeit liegt hier das Protokoll.",
  "momente.artQz": "Qualitätszeit",
  "momente.artAufdeck": "Aufdeck-Runde",
  "momente.aufdeckStandard": "Ihr habt eure Top 5 und Tipps einander aufgedeckt.",
  "momente.impuls": "Zwischenzeit-Impuls:",
  "momente.artProzess": "Prozessreflexion",
  "momente.prozessStandard": "Ihr habt eure Prozessreflexion gemeinsam aufgedeckt.",
  "teil.gateAufloesung": "Die Gemeinsame Auflösung öffnet, sobald ihr beide eure Auftragsklärung aus eurem eigenen Raum freigegeben habt.",
  "teil.gemeinsam": "Gemeinsame Auflösung beginnen",
  "teil.gemeinsamSub": "Startet gemeinsam mit der Auflösung eurer Spekulationen, daraus entstehen die Ziele für die Begleitung.",
  "teil.gemeinsamWeiter": "Gemeinsame Auflösung fortsetzen",
  "teil.gemeinsamWeiterSub": "Ihr macht genau dort weiter, wo ihr pausiert habt.",
  "teil.regal": "Geteiltes",
  "teil.agenda": "Gemeinsamer Fokus",
  "teil.qz": "Gemeinsame Momente",

  // Zeitleiste
  // S95.7 · Aufbewahrter Gesprächsverlauf und Replay-Eingang.
  "verlauf.einstTitel": "Gesprächsverläufe",
  "verlauf.einstImmer": "Aufbewahren",
  "verlauf.einstFragen": "Jedes Mal fragen",
  "verlauf.einstErklaerung": "Aufbewahrte Verläufe kannst du später noch für einen Ausschnitt nutzen. Sie liegen in deinem Raum und sind einzeln löschbar.",
  "verlauf.erstInfo": "Dieser Gesprächsverlauf bleibt in deinem Raum — so kannst du auch später noch einen Ausschnitt daraus teilen. Nur du siehst ihn. In den Einstellungen kannst du das umstellen oder ihn löschen.",
  "verlauf.frage": "Diesen Gesprächsverlauf in deinem Raum aufbewahren?",
  "verlauf.frageJa": "Aufbewahren",
  "verlauf.frageNein": "Nicht aufbewahren",
  "verlauf.zlLesen": "Das ganze Gespräch lesen",
  "verlauf.leseTitel": "Gespräch vom {datum}",
  "verlauf.leseZu": "Schließen",
  "verlauf.leseLeer": "Von diesem Gespräch ist nichts Lesbares aufbewahrt.",
  "verlauf.zlLoeschen": "Verlauf löschen",
  "verlauf.teilen": "Etwas aus dem Gespräch teilen",
  "verlauf.teilenLaeuft": "Gerade läuft ein Reflexionsgespräch. Du kannst dieses Gespräch dort ansprechen — oder die laufende Sitzung erst beenden und dann von hier aus eine neue beginnen.",
  "verlauf.loeschFrage": "Diesen Verlauf endgültig löschen? Der Zeitleisten-Eintrag bleibt.",
  "verlauf.alleLoeschen": "Alle aufbewahrten Verläufe löschen",
  "zeit.heute": "heute",
  "zeit.gestern": "gestern",
  "zeit.vorTagen": "vor {n} Tagen",
  "zeit.vorWoche": "vor einer Woche",
  "zeit.vorWochen": "vor {w} Wochen",
  "zeit.vorMonat": "vor einem Monat",
  "zeit.vorMonaten": "vor {m} Monaten",
  "zeit.vorJahr": "vor einem Jahr",
  "zeit.vorJahren": "vor {j} Jahren",
  "zeitleiste.hilfe": "Hier findest du Einträge aller Gespräche mit Zusammenfassung und im Detail, zum Nachlesen und falls noch etwas geteilt werden mag.",
  "rank.frei": "frei — hierhin ziehen oder antippen",
  "zeitleiste.tpAuftrag": "Auftragsklärung",
  "zeitleiste.tpMess": "Prozessreflexion",
  "zeitleiste.eintragAuftrag": "Auftragsklärung abgeschlossen — {n} von {gesamt} Punkten für die gemeinsame Session freigegeben.",
  "zeitleiste.detailsAuf": "Freigegebene Punkte ansehen",
  "zeitleiste.detailsZu": "Freigegebene Punkte ausblenden",
  "zeitleiste.eintragMess": "Verdeckter Beitrag abgegeben — aufgedeckt wird gemeinsam in eurer nächsten Session.",
  "zeitleiste.leer": "Noch keine Einträge — sie entstehen aus deinen Gesprächen.",

  // Regal (Geteiltes)
  // S114.4 · Der Fussnoten-Text (regal.intro) ist hier aufgegangen; der
  // Schluessel bleibt, seine Render-Stelle ist entfallen.
  "regal.titel": "Hier liegt, was ihr aus euren Einzelreflexionen lesbar gemacht habt — als eure Erfahrungen, nicht als Nachricht oder Anforderung. Zum Lesen, wenn und wann du magst. Reagieren ist frei, der beste Ort dafür ist das Gespräch.",
  "regal.leer": "Es gibt noch keine geteilten Erfahrungen.",
  "regal.stGelesen": "gelesen",
  "regal.stInAgenda": "in der Agenda",
  "regal.stZielVorschlag": "als Ziel vorgeschlagen",
  "regal.stZurueckziehbar": "Noch zurückziehbar",
  "regal.btnZurueckziehen": "Zurückziehen",
  "regal.btnGelesen": "Gelesen ✓",
  "regal.btnBesprechen": "In der Qualitätszeit besprechen",
  "regal.btnZiel": "Als Ziel vorschlagen",

  // Agenda
  // S114.4 · Statt einer Ueberschrift, die die Regalzeile wiederholt,
  // steht in der Box jetzt der Hilfetext.
  "agenda.hilfe": "Die Zusammenfassung eurer gemeinsam vereinbarten Fokusthemen und Absprachen.",
  "weg.optQzTeil": "Qualitätszeit — gestaltet eure gemeinsame Zeit; ich begleite euch dabei, ob ihr etwas zu besprechen habt oder einfach Zeit miteinander verbringen wollt.",
  "weg.aufloesungStart": "Eure Freigaben liegen bereit: Startet eure Gemeinsame Auflösung im gemeinsamen Raum, um eure gemeinsamen Ziele zu finden.",
  "weg.aufloesungStartMitAufdeck": "Eure Freigaben liegen bereit: Startet eure Gemeinsame Auflösung im gemeinsamen Raum — sie beginnt mit der Auflösung eurer Rate-Runde aus der Auftragsklärung und führt zu euren gemeinsamen Zielen.",
  "weg.optRegalTeil": "In den Regalen findet ihr geteilte Erlebnisse aus den Einzelsessions, Erinnerungen an gemeinsame Sessions und eure Vereinbarungen.",
  "agenda.gruppeAuftraege": "Entwicklungsthemen / Ziele",
  "agenda.auftraegeLeer": "Noch keine Ziele — sie entstehen durch gemeinsamen Beschluss in eurer Gemeinsamen Auflösung oder einer Qualitätszeit.",
  "agenda.gruppePunkte": "Gesprächspunkte",
  "agenda.gruppeBacklog": "Backlog — ruht gerade",
  "agenda.backlogHinweis": "Zurückgestellt, weil gerade an höher Priorisiertem gearbeitet wird — reaktiviert wird gemeinsam in euren Sessions.",
  "agenda.gruppeAbsprachen": "Weitere Absprachen",
  "agenda.artGemeinsam": "gemeinsam",
  "agenda.artIndividuell": "individuell",
  "agenda.leer": "Die Agenda ist leer.",
  "agenda.st.open": "offen",
  "agenda.st.discussed": "besprochen",
  "agenda.st.selfResolved": "selbst geklärt",
  "agenda.btnAbr": "Haben wir selbst geklärt ✓",
  "agenda.btnVor": "In der Qualitätszeit besprechen",
  "agenda.stKandidat": "Ziel-Kandidat",
  "agenda.stVor": "vorgemerkt für die Qualitätszeit",

  // Chat
  "chat.platzhalter": "Deine Nachricht…",
  "chat.senden": "Senden",
  "chat.sendenAls": "Senden als",
  "chat.sendenAlsName": "Senden als {name}",
  "chat.wirBeide": "Wir beide",
  "chat.und": "und",
  "chat.raumVerlassen": "← Raum verlassen",
  "chat.raumVerlassenKnopf": "Raum verlassen",
  "chat.deineZahl": "Deine Zahl:",
  "chat.tippt": "Die Begleitung schreibt",
  "chat.diktieren": "Diktieren",
  "chat.ausgelastetWarte": "Gerade ist viel los \u2014 ich bleibe dran \u2026",
  "chat.strukturKorrektur": "Formkorrektur l\u00e4uft (Entwicklungsumgebung) \u2026",
  "chat.strukturRettung": "Antwortform aus Freitext \u00fcbernommen (Entwicklungsumgebung).",
  // CR-6 (C26) · Platzhalter der Bloecke und Meldungen der Engine — vorher fest deutsch im Code.
  "block.gate": "Deine Abschluss-Übersicht zur Freigabe:",
  "block.gateart": "Deine Selbstmitteilung zur Freigabe:",
  "block.moment": "Protokoll der gemeinsamen Qualitätszeit gespeichert.",
  "block.qz": "Eure Einladungen zu gemeinsamen Momenten:",
  "block.auftrag": "Auftrags-Änderung übernommen.",
  "engine.abgeschlossen": "Diese Sitzung ist abgeschlossen.",
  "engine.blockUngueltig": "Das hat gerade nicht geklappt — bitte die Begleitung im Gespräch, den letzten Schritt zu wiederholen.",
  "chat.erneutSenden": "Erneut senden",
  // UX-2 · Ausgang ohne Abschluss; Neuladen bei verlorener Anmeldung.
  "chat.pausieren": "Pausieren — später weitermachen",
  "chat.neuLaden": "Seite neu laden",

  // Gate (Selbstmitteilung)
  "gate.titel": "Deine Selbstmitteilung zur Freigabe",
  "gate.wish": "Wunsch: ",
  "ausschnitt.zugang": "Stellen aussuchen, die {partner} lesen darf",
  "ausschnitt.luecken": "Manches aus diesem Gespräch bleibt hier. Tippen wählt aus, Gedrückthalten nimmt alles bis dorthin mit.",
  "ausschnitt.zaehler": "{n} Paare",
  "ausschnitt.richtwert": "Das ist inzwischen eine Menge Text. Magst du enger auswählen?",
  "ausschnitt.weiter": "Ansehen, wie es ankommt",
  "ausschnitt.behalten": "Noch für mich behalten",
  "ausschnitt.zurueck": "Zurück zur Auswahl",
  "ausschnitt.denkarbeit": "Ein Stück Denkarbeit von {name}",
  "ausschnitt.rahmenPlatzhalter": "Ein Satz dazu, wenn du magst",
  "ausschnitt.entfernen": "Aus dem Ausschnitt nehmen",
  "gate.weg.selbst": "Ich sage es selbst — bleibt hier",
  // UX-1/U9 · Die Karenz steht am Entscheidungspunkt, nicht erst im Regal.
  "gate.karenz": "{partner} sieht es erst in {minuten} Minuten. Bis dahin kannst du es zurückziehen.",
  "gate.weg.regal": "{partner} kann es lesen, wenn es passt",
  "gate.weg.moment": "Kommt beim nächsten gemeinsamen Gespräch zur Sprache",

  // Kapitel-Zwischenhalt
  "kapitel.geschafft": "Kapitel {n} geschafft – {titel}",
  "kapitel.weitermachen": "Weitermachen: Kapitel {n} · {titel}",
  "kapitel.frageTitel": "Eine Frage zur Aufdeck-Runde:",
  "kapitel.frage": "Hättest du Freude daran, wenn ihr eure Top 5 in der Aufdeck-Runde einander preisgebt – auch wenn der Gedanke im ersten Moment vielleicht etwas Aufregung und Unsicherheit auslöst?",
  "kapitel.frageSub": "Gezeigt würden dabei nur: deine Top 5 und deine drei Tipps für {partner} – nichts aus eurem Gespräch hier.",
  "kapitel.ja": "Ja, gern",
  "kapitel.jaNote": "Schön – die Aufdeck-Runde wird startbar, sobald ihr beide so weit seid.",
  "kapitel.neinNote": "Alles gut – das bleibt bei dir. Beim Abschluss fragt die App noch genau einmal, danach nicht mehr.",

  // Aufdeck-Tafel
  "aufdeck.titel": "Aufdeckung",
  "aufdeck.titelTeil": "Aufdeckung – {owner}s Stapel",
  "aufdeck.intro": "Kein richtig, kein falsch, keine Punkte: Markiert ist, wo Tipp und Stapel einander berühren. Unterschiede sind ein Befund über zwei Blickwinkel – und oft das beste Gesprächsmaterial.",
  "aufdeck.getippt": "{tipper} hat getippt, was {owner} am Herzen liegt",
  "aufdeck.tippVon": "Tipp von {name}",
  "aufdeck.topVon": "Top 5 von {name}",
  "aufdeck.beruehrungen": "Berührungspunkte: ",
  "aufdeck.verschieden": "Zwei verschiedene Blicke – Stoff für ein gutes Gespräch.",
  "aufdeck.weiter": "Weiter — wir sprechen darüber",
  "aufdeck.fehlt": "Aufdeck-Daten fehlen – bitte die Runde neu beginnen.",

  // Start-Fehler
  "fehler.aufdeckDaten": "Für die Aufdeck-Runde fehlen Stapel (Top 5) oder Tipps (Top 3) – bitte im Gespräch um eine Korrektur-Runde bitten.",
  "fehler.aufloesungFehlt": "Die Gemeinsame Auflösung öffnet, sobald ihr beide eure Auftragsklärung abgeschlossen und freigegeben habt.",

  // Wegweiser (Nutzerführung, S35) — aus dem Zustand berechnete nächste Schritte
  "weg.titel": "Wegweiser",
  "weg.einzelPause": "Deine Auftragsklärung in deinem Raum ist bei Kapitel {n} pausiert — du kannst genau dort weitermachen.",
  "weg.aufloesungFehltDu": "Für die Gemeinsame Auflösung fehlt noch deine Freigabe aus der Auftragsklärung.",
  "weg.aufloesungFehltPartner": "Für die Gemeinsame Auflösung fehlt noch die Freigabe von {partner}.",
  "weg.aufloesungFehltBeide": "Die Gemeinsame Auflösung öffnet, sobald ihr beide eure Auftragsklärung freigegeben habt.",
  "weg.regalNeu": "Im Regal im gemeinsamen Raum liegt Neues für dich ({n}) — zum Lesen, wenn du magst.",
  "weg.agendaOffen": "Offene Punkte auf eurer Agenda: {n} — merkt sie in der Agenda für eure Qualitätszeit vor oder räumt sie als selbst geklärt ab.",
  "weg.messBereit": "Eure Prozessreflexion ist vollständig — die Aufdeckung wartet in eurer nächsten Qualitätszeit.",
  "weg.messOffen": "Eine Prozessreflexions-Runde in deinem Raum wartet auf deinen verdeckten Beitrag.",
  "weg.momentOffen": "Eure Qualitätszeit im gemeinsamen Raum ist offen — ihr könnt genau dort weitermachen.",
  "weg.aufloesungOffen": "Eure Gemeinsame Auflösung ist offen — ihr könnt genau dort weitermachen.",
  // UX-1/U11 · "erster Schritt" nur, solange es wirklich der erste ist.
  "weg.soloOffen": "Dein Reflexionsgespräch ist offen — du kannst dort weitermachen.",
  "weg.soloErster": "Ein guter erster Schritt: ein Reflexionsgespräch — dein privater Raum zum Sortieren.",
  "weg.startAuftrag": "Ein guter erster Schritt: Starte direkt mit deiner Auftragsklärung in deinem Raum — wir schauen, wo du dir Entwicklung wünschst und wie ich dich begleiten kann.",
  "weg.startSolo": "Deinen Raum kannst du auch erstmal für ein Reflexionsgespräch nutzen.",
  "weg.startSoloJederzeit": "Deinen Raum kannst du jederzeit für ein Reflexionsgespräch nutzen.",
  "weg.optAuftragEuch": "Du kannst auch direkt mit deiner Auftragsklärung starten — wir schauen, wo du dir Entwicklung wünschst und wie ich euch begleiten kann.",
  "weg.optQz": "Oder ihr beginnt gemeinsam mit einer Qualitätszeit im gemeinsamen Raum.",
  "weg.optRueckblickSpaeter": "Nach einiger Zeit kannst du auch in die vergangenen Gespräche schauen und die Zwischenzeit reflektieren.",
  "weg.optRueckblick": "Oder schaue in die vergangenen Gespräche und beantworte die Prozessreflexion.",
  /* S140 · Wegweiser in den Einstellungen. Bis hierher hatte der Screen keine
     Kandidaten — damit blendete aktualisiereWegweiser() Panel UND Zeichen aus,
     und der Ort war der einzige ohne Wegweiser. Einen "nächsten Schritt" wie in
     den Vorräumen gibt es hier nicht; die Stufe-4-Zeilen sagen deshalb, was die
     beiden Zonen bedeuten. Stufe 2 trägt den einen Zustand, der wirklich
     wartet: ein offener Sprachvorschlag. */
  "weg.einstSprachAntrag": "{partner} schlägt einen Wechsel der Begleitungssprache vor — entschieden wird er in der Agenda im gemeinsamen Raum.",
  "weg.einstSprachWartet": "Dein Sprachvorschlag wartet auf {partner} — er liegt in der Agenda im gemeinsamen Raum.",
  /* S142 · Zwei Texte statt einem. Der eingerichtete Zustand sagt etwas
     anderes (aendern) als der leere (hinterlegen) — ein Satz mit
     Und-sonst-anders-Teil waere in beiden Lagen halb falsch. Die Stufe wechselt
     mit: fehlende Adresse ist ein offener Punkt (3), eine vorhandene eine
     stehende Auskunft (4). */
  "weg.einstZugang": "Für deine Zugangslinks ist noch keine E-Mail-Adresse hinterlegt — hinterlege sie hier, bevor du sie brauchst: Sie holt dich auf ein neues Gerät zurück.",
  "weg.einstZugangDa": "Für deine Zugangslinks ist eine E-Mail-Adresse hinterlegt — du kannst sie hier jederzeit ändern.",
  "weg.einstEndgueltig": "Verläufe löschen lässt sich nicht zurücknehmen; die Zeile nennt dir vorher die Zahl.",
  /* Paarsprache — beidseitig bestätigter Wechsel (S30·C3) */
  "paarspr.aktuell": "Eure gemeinsame Begleitungssprache: {sprache}.",
  "paarspr.vorschlagen": "Wechsel zu {sprache} vorschlagen",
  "paarspr.wartet": "Dein Vorschlag ({sprache}) wartet auf die Bestätigung von {partner}.",
  "paarspr.vorschlag": "{partner} schlägt vor, zu {sprache} zu wechseln.",
  "paarspr.bestaetigen": "Bestätigen",
  "paarspr.ablehnen": "Ablehnen",
  "paarspr.zurueckziehen": "Zurückziehen",
  "paarspr.gewechselt": "Von euch beiden bestätigt — die Begleitungssprache ist jetzt {sprache}.",
  "paarspr.hinweisLaufend": "Laufende Gespräche behalten ihre Sprache; neue starten in der neuen.",
  // UX-1/U18 · Sprachen in der Sprachwahl heissen, wie sie sich selbst nennen.
  "sprache.eigen.de": "Deutsch",
  "sprache.eigen.en": "English",
  "paarspr.name.de": "Deutsch",
  "paarspr.name.en": "Englisch",

  // Prozessreflexion
  "mess.titel": "Prozessreflexion",
  "prozess.titel": "Prozessreflexion",
  "prozess.intro": "In eurer gemeinsamen Entwicklung verschieben sich Ziele und Themen manchmal unterwegs. Diese Runde schaut nach, wo ihr gerade steht — verdeckt; aufgedeckt wird gemeinsam.",
  "mess.gruppeThemen": "Eure gemeinsamen Themen",
  "mess.gesperrt": "Euer Rhythmus: {rhythmus}. Die nächste Prozessreflexion öffnet am {datum}.",
  "mess.zrWoche": "in der letzten Woche",
  "mess.zrWochen": "in den letzten {w} Wochen",
  "mess.zrTage": "in den letzten {n} Tagen",
  "messiv.titel": "Prozessreflexions-Rhythmus",
  "messiv.aktuell": "Aktuell: {rhythmus}. Die Frage der Prozessreflexion bezieht diesen Abstand ein.",
  "messiv.eingabe": "Abstand in Tagen:",
  "messiv.vorschlagen": "Neuen Rhythmus vorschlagen",
  "messiv.wartet": "Dein Vorschlag ({rhythmus}) wartet auf {partner}.",
  "messiv.vorschlag": "{partner} schlägt vor: {rhythmus}.",
  "messiv.bestaetigen": "Bestätigen",
  "messiv.ablehnen": "Ablehnen",
  "messiv.zurueckziehen": "Vorschlag zurückziehen",
  "messiv.gewechselt": "Übernommen: {rhythmus}.",
  "messiv.hinweis": "Der Rhythmus gilt für euch beide — Änderungen bestätigt die andere Person.",
  "messiv.rhWoche": "einmal die Woche",
  "messiv.rhWochen": "alle {w} Wochen",
  "messiv.rhTage": "alle {n} Tage",
  "mess.abgegeben": "Dein Beitrag ist abgegeben — aufgedeckt wird gemeinsam im nächsten Moment, häppchenweise.",
  "mess.verdeckt": "Prozessreflexion — verdeckt; {partner} sieht deine Werte erst bei der gemeinsamen Aufdeckung",
  "mess.gruppeWesen": "Euer Beziehungswesen",
  /* S107 · Das Beziehungswesen tritt an die Stelle von closeness/guess.
     Beide bewerten DASSELBE Dritte statt einander — damit gibt es keinen wahren
     Wert mehr, an dem jemand falsch liegen könnte, und keine Rollen (Ratender /
     Geratener). Siehe docs/designnotiz-beziehungswesen.md. */
  "mess.wesen": "Wie geht es eurem Beziehungswesen {zeitraum}? (1–10)",
  "mess.wesenHilfe": "Angenommen, eure Beziehung wäre ein eigenständiges Wesen mit eigenen Bedürfnissen und Gefühlen — wie ergeht es ihm in der letzten Zeit?",
  // UX-5 · Abgabe erst, wenn jeder Regler einmal angefasst wurde.
  "mess.alleRegler": "Bitte stelle jeden Regler einmal ein — auch wenn die Mitte für dich stimmt.",
  "mess.fit": "Wie genau trifft das Thema „{text}“ euren aktuellen Entwicklungsfokus? (1–10)",
  // S107 · Wirksamkeit: individuell erlebt. Ein Unterschied zwischen euch beim
  // SELBEN Thema ist ein Gesprächsanlass für sich.
  "mess.wirksam": "Wie wirksam fühlst du dich beim Thema „{text}“? (1–10)",
  "mess.abgeben": "Verdeckt abgeben",
  "mess.danke": "Danke — verdeckt abgelegt.",
  "mess.bereit": " Ihr seid beide dran gewesen: Die Aufdeckung wartet in eurer nächsten Qualitätszeit.",

  // Qualitätszeit

  // Kernwetten-Panels (UI-Chrome; Inhalte/DOMAINS sind Korpus)
  "kw.bereich": "Bereich {i} von {n}",
  // Gegensatzpaar-Regler: Ist-Frage (rotierender Pool) + Pol-Legende, Stimmig-Frage (rotierender Pool)
  "kw.poleLegende": "(1={p0} … 10={p1})",
  "kw.istPool0": "Wo steht ihr gerade?",
  "kw.istPool1": "Was lebt ihr gerade?",
  "kw.istPool2": "Wo verortest du eure Beziehung gerade?",
  "kw.idealPool0": "Wo wäre es für dich stimmig?",
  "kw.idealPool1": "Was wäre deine Idealvorstellung?",
  "kw.idealPool2": "Wie sollte es sein?",
  "kw.idealPool3": "Wie würdest du es gern leben?",
  "kw.wichtig": "Wie wichtig ist dir das? (1 kaum … 10 zentral)",
  "kw.zufrieden": "Wie zufrieden bist du damit gerade? (1 … 10)",
  // Panel-Echo: kompakte Zusammenfassungszeile im Verlauf, wenn ein Regler/Slider-Panel schließt
  "echo.safety": "Sicherheitsfrage: {n}",
  "echo.closing": "Gespräch: {nameA} {a} · {nameB} {b}",
  "echo.regler": "{n} Lebensbereiche eingeschätzt",
  "echo.rankingSelf": "Top 5 gestapelt",
  "echo.rankingGuess": "Vermutung abgegeben",
  "echo.baseline": "Startwerte verdeckt erhoben",
  "sw.titel": "Startwert, verdeckt — bitte nur {name} schauen",
  "sw.frage": "{name}: Wie nah seid ihr dem heute? (1–10)",
  "sw.ok": "Verdeckt übernehmen",
  "fg.titel": "Deine Freigabe — nur angekreuzte Punkte werden für das gemeinsame Gespräch bereitgelegt",
  "fg.wieder": "Und ein einziges Mal noch die Aufdeck-Runde: Hättest du Freude daran, wenn ihr eure Top 5 einander preisgebt – auch wenn der Gedanke vielleicht etwas Aufregung auslöst? Gezeigt würden nur deine Top 5 und deine drei Tipps für {partner}. Ohne Häkchen bleibt alles bei dir; danach fragt niemand mehr.",
  "fg.check": "Ja – Top 5 und Tipps dürfen in der Aufdeck-Runde gezeigt werden.",

  // Zugangslinks per E-Mail (App-intern)
  /* S142 · Die Zeile hiess "Zugang wiederfinden". Das benannte den Anlass,
     nicht die Sache: Dahinter liegt genau eine hinterlegte Adresse, und im
     eingerichteten Zustand tut man dort nichts anderes, als sie zu aendern.
     Der Name sagt das jetzt. */
  "rec.titel": "E-Mail-Adresse für deine Zugangslinks",
  /* S143 · Aufgeteilt statt dupliziert. Steht die maskierte Adresse da, sagt
     sie selbst, dass eine hinterlegt ist — der erste Satz waere dann eine
     Wiederholung. Ohne Maske (aelterer Worker, lokales Backend) traegt ihn
     rec.hinterlegtDa. Der Zweck-Satz gilt in beiden Faellen und steht deshalb
     genau einmal. */
  "rec.hinterlegtDa": "Eine bestätigte E-Mail-Adresse ist hinterlegt.",
  "rec.hinterlegtZweck": "Wenn du dich auf einem neuen Gerät anmelden oder deinen Zugang verlierst, kannst du dir darüber einen frischen Link schicken lassen.",
  "rec.neu": "Hinterlege eine E-Mail-Adresse, damit du dir bei Bedarf einen neuen Zugangslink schicken lassen kannst — auch für ein zweites Gerät. Über diese Adresse erhältst du außerdem wichtige Betriebsmitteilungen (z. B. geplante Wartung oder Sicherheitshinweise) — keine Werbung. Nimm ein Postfach, auf das nur du Zugriff hast.",
  "rec.platzhalter": "dein@postfach.de",
  "rec.aendern": "Adresse ändern",
  "rec.bitte": "Bitte eine Adresse eingeben.",
  "rec.codeSenden": "Bestätigungscode senden",
  "rec.codeLabel": "6-stelliger Code",
  "rec.codeUnterwegs": "Ein 6-stelliger Code ist unterwegs an {email}. Schau auch im Spam-Ordner nach.",
  "rec.bestaetigen": "Adresse bestätigen",
  "rec.neuAnfordern": "Neuen Code anfordern",
  "rec.pflicht.titel": "Sichere zuerst deinen Zugang",
  "rec.pflicht.text": "Damit du deinen Zugang nicht verlieren kannst, hinterlege jetzt eine E-Mail-Adresse und bestätige sie mit dem Code, den wir dir schicken. Über diese Adresse bekommst du bei Bedarf einen neuen Zugangslink und wichtige Betriebsmitteilungen (z. B. geplante Wartung oder Sicherheitshinweise) — keine Werbung. Nimm ein Postfach, auf das nur du Zugriff hast.",
  "rec.pflicht.stoerung": "Der Versand klappt gerade nicht. Das liegt an uns, nicht an dir. Du kannst jetzt hineingehen und die Adresse später im eigenen Raum hinterlegen — bitte hole es nach, sonst hängt dein Zugang an diesem einen Gerät.",
  "rec.pflicht.stoerungRate": "Es sind gerade zu viele Anfragen von diesem Zugang aus gelaufen — der Versand pausiert für eine Weile. Du kannst jetzt hineingehen und die Adresse später im eigenen Raum hinterlegen. Bitte hole es nach, sonst hängt dein Zugang an diesem einen Gerät.",
  "rec.rateWarten": "Zu viele Anfragen in kurzer Zeit. In etwa {minuten} Minuten geht es wieder.",
  "rec.pflicht.notausgang": "Ohne Adresse weiter",

  // Diktat
  "diktat.mobil": "Diktat: Tippe auf das Mikrofon deiner Bildschirmtastatur — der Text landet direkt im Eingabefeld.",
  "diktat.windows": "Diktat: Windows-Taste + H drücken — die Windows-Diktierfunktion schreibt direkt ins Eingabefeld.",
  "diktat.mac": "Diktat: Zweimal die Fn-Taste (🌐) drücken — das macOS-Diktat schreibt direkt ins Eingabefeld.",
  "diktat.allgemein": "Diktat: Nutze die Diktierfunktion deines Systems — der Text landet direkt im Eingabefeld.",
  "diktat.unterbrochen": "Diktat unterbrochen — einfach erneut auf 🎤 tippen.",
  "diktat.laeuft": "Diktat läuft — sprich einfach; ⏹ beendet.",
  "sprache.diktat": "de-DE",

  // Artefakt-Hülle (Einrichtung / Rollenwahl)
  "einr.titel": "Einrichtung",
  "einr.umgebung": "Entwicklungsumgebung (Artefakt) · Kern {version}",
  "einr.nameA": "Name Person A ",
  "einr.nameB": "Name Person B ",
  "einr.los": "Loslegen",
  "einr.wer": "Wer bist du gerade? (Dev-Umschalter — produktiv übernimmt das der Magic-Link)",
  "einr.selbsttest": "Selbsttest",
  "einr.selbsttestLaeuft": "Selbsttest läuft…",
  "einr.sprache": "Sprache der Begleitung ",

  /* Produktiv-Client (Wiedereinstieg) — Turn 46.
     Neu gegenueber der Vorfassung: die Gueltigkeit steht VORHER da, nicht
     erst in der Quittung, und die Nicht-Auskunft wird als Absicht benannt.
     Die Minuten kommen als Argument aus core/zugang-fristen.js — nie als
     Zahl im Text (sonst laeuft der Wortlaut von der Frist weg).
     Entfallen: "wieder.email" (steht im Platzhalter), "wieder.sendet" (die
     Zeile schreibt in sich weiter, es gibt keinen Knopfzustand mehr). */
  "wieder.titel": "Zugangslink für deinen Account.",
  "wieder.intro": "Wenn du schon teilnimmst, schicken wir dir einen neuen Zugangslink an die Adresse, die du hinterlegt hast.",
  "wieder.anfordern": "Neuen Link anfordern",
  "wieder.hinweis": "Der Link gilt {minuten} Minuten und nur einmal. Ob eine Adresse hinterlegt ist, sagen wir nicht — die Antwort ist immer dieselbe.",
  "wieder.bitte": "Bitte deine Adresse eingeben.",
  "wieder.format": "Das sieht nicht nach einer E-Mail-Adresse aus.",
  "wieder.gesendet": "Gesendet",
  "wieder.unterwegs": "Falls diese Adresse hinterlegt ist, ist ein Link unterwegs — {minuten} Minuten gültig. Schau auch im Spam-Ordner nach.",
  "wieder.quittungTitel": "Sieh in deinem Postfach nach.",
  "wieder.startFehler": "Start fehlgeschlagen: {fehler}",
  // Sonderlage: verbrauchter/abgelaufener Link. KEINE Fehlerbox — die Lage
  // ist kein Fehler des Nutzers, sondern der normale Ablauf eines
  // Einmal-Links. Sie wird deshalb zur Ueberschrift.
  "wieder.einmalCaps": "Einmal-Link",
  "wieder.einmalTitel": "Dieser Link wurde bereits verwendet.",
  "wieder.einmalText": "Jeder Zugangslink gilt einmal. Fordere unten einen neuen an — an dieselbe Adresse.",
  // Untere Zone: die Bedingung, die nicht beim Nutzer liegt.
  "wieder.badge": "Nur mit Einladung",
  "wieder.bedingung": "Raumzuzweit öffnet nur mit Einladung.",
  "wieder.landingText": "Noch nicht dabei? Auf raumzuzweit.de steht, worum es geht — und du kannst dich für den Start eintragen.",
  "wieder.landingZeile": "Über raumzuzweit",

  // Worker-Fehler-Codes (clientseitige Wortlaute = heutige Server-Meldungen)
  "fehler.code.names_required": "nameA und nameB sind Pflicht",
  "fehler.code.email_invalid": "Bitte eine gültige E-Mail-Adresse angeben.",
  "fehler.code.email_taken": "Diese Adresse ist bereits hinterlegt.",
  "fehler.code.link_unknown": "Dieser Zugangslink ist unbekannt.",
  "fehler.code.link_used": "Dieser Zugangslink wurde bereits verwendet.",
  "fehler.code.link_expired": "Dieser Zugangslink ist abgelaufen.",
  "fehler.code.no_session": "Kein gültiger Zugang.",
  "fehler.code.pin_none": "Es liegt keine offene Bestätigung vor. Bitte fordere einen neuen Code an.",
  "fehler.code.pin_wrong": "Der Code stimmt nicht. Bitte prüfe die Eingabe.",
  "fehler.code.pin_expired": "Der Code ist abgelaufen. Bitte fordere einen neuen an.",
  "fehler.code.pin_tries": "Zu viele Fehlversuche. Bitte fordere einen neuen Code an.",
  "fehler.code.mail_failed": "Der Versand ist gerade nicht möglich. Bitte versuche es später erneut.",
  "fehler.code.verify_rate": "Zu viele Anfragen. Bitte etwas später erneut.",
  "fehler.code.email_mismatch": "Die Adresse passt nicht zur offenen Bestätigung. Bitte fordere einen neuen Code an.",
  // CR-2.4/2.5 · Stoerungen mit Handlung statt Rohtext; Start ohne Netz.
  "fehler.code.netz": "Gerade keine Verbindung. Dein Text ist nicht verloren – bitte versuche es gleich noch einmal.",
  "fehler.code.server": "Der Dienst antwortet gerade nicht richtig. Dein Text ist nicht verloren – bitte versuche es gleich noch einmal.",
  "fehler.code.sitzung": "Deine Anmeldung ist abgelaufen und ließ sich nicht erneuern. Bitte lade die Seite neu.",
  "fehler.code.llm_stille": "Die Verbindung ist still geworden. Deine Nachricht ist nicht verloren – bitte sende sie noch einmal.",
  "fehler.code.llm_abbruch": "Die Antwort ist unterwegs abgerissen. Deine Nachricht ist nicht verloren – bitte sende sie noch einmal.",
  "fehler.code.llm_leer": "Es kam keine Antwort an. Deine Nachricht ist nicht verloren – bitte sende sie noch einmal.",
  "start.offlineTitel": "Gerade keine Verbindung",
  "start.offlineText": "Dein Zugang ist nicht verloren. Sobald das Netz wieder da ist, geht es hier weiter.",
  "start.offlineNochmal": "Erneut versuchen",
  "wieder.keinNetz": "Gerade keine Verbindung – es wurde nichts gesendet. Bitte versuche es gleich noch einmal.",
  // CR-1.2 · Prozessreflexion: abgewiesene Abgabe (vorher ohne jede Meldung).
  "fehler.code.mess_invalid": "Die Abgabe ist nicht angekommen. Deine Regler stehen noch – bitte gib noch einmal ab.",
  // R0 · Kontingent-Waechter: eigene Codes, damit eine bewusste Grenze
  // nicht als Stoerung erscheint (und kein Wiederholen angeboten wird).
  "fehler.code.quota_limit": "In den letzten Tagen ist hier viel Raum genutzt worden — mehr, als der Begleitung guttut. Das Kontingent füllt sich von selbst wieder auf; vielleicht ist bis dahin auch ein guter Moment, etwas davon ins echte Gespräch zu tragen.",
  "fehler.code.quota_rate": "Das ging gerade sehr schnell hintereinander. Lass uns kurz durchatmen — in einer Minute geht es hier weiter.",
  "fehler.code.quota_duplikat": "Diese Nachricht kam gerade mehrfach identisch an. Wenn du sie wirklich noch einmal meinst, formuliere sie bitte leicht anders — dann geht es hier normal weiter.",
  // R7 · Worker-Mails: Push war laengst uebersetzt (paar.locale), die Mails nicht.
  "mail.relink.betreff": "Neuer Zugangslink für dein Konto erzeugt",
  "mail.relink.text": "Für deinen Zugang zu raumzuzweit wurde soeben vom Betreiber ein neuer Zugangslink erzeugt.\n\nWarst du das nicht bzw. hast du das nicht angefragt, melde dich bitte umgehend beim Betreiber.",
  "mail.resend.betreff": "Dein neuer Zugangslink",
  "mail.resend.text": "Hier ist dein neuer Zugangslink zu raumzuzweit:\n\n{link}\n\nDer Link ist etwa 15 Minuten gültig und nur einmal verwendbar.",
  "mail.recover.betreff": "Dein Zugang zu raumzuzweit",
  "mail.recover.text": "Hier ist dein neuer persönlicher Zugangslink:\n\n{link}\n\nEr ist etwa 15 Minuten gültig und nur einmal verwendbar. Falls du das nicht angefordert hast, kannst du diese Nachricht ignorieren.",
  "mail.fuss": "Diese Nachricht gehört zu deinem Zugang bei raumzuzweit. Sie wird nur verschickt, wenn jemand sie anfordert — Werbung kommt hier nie an.",
  "mail.pin.betreff": "Dein Bestätigungscode",
  "mail.pin.text": "Dein Bestätigungscode für raumzuzweit lautet:\n\n{pin}\n\nEr ist etwa 15 Minuten gültig. Falls du das nicht angefordert hast, kannst du diese Nachricht ignorieren.",
  "fehler.code.llm_overloaded": "Der Dienst ist gerade stark ausgelastet. Deine Nachricht ist nicht verloren \u2014 bitte sende sie gleich noch einmal.",

  // Theme-Umschalter
  "theme.hell": "Hell",
  "theme.dunkel": "Dunkel",
  "theme.auto": "Automatisch",
  // D12-2d · Einstellungs-Blatt: Ansicht (persoenlich, sofort) und
  // Oberflaechensprache (persoenlich). Die Paarsprache wird in der Agenda
  // vereinbart — sie ist eine Absprache, kein Schalter.
  "einst.titel": "Einstellungen",
  "einst.ansicht": "Ansicht",
  "einst.sprache": "Sprache der Oberfläche",
  "einst.vorschlagen": "Sprachwechsel vorschlagen ({sprache})",
  "einst.antragOffen": "Ein Wechsel zu {sprache} steht in der Agenda.",
  // U7 · Der Screen trennt nach REICHWEITE, nicht nach Thema: oben, was nur
  // fuer die eigene Person gilt; unten, was Folgen hat. (UX-1/U12: Hier stand
  // "nur auf diesem Geraet" — Ansicht, Sprache und Verlaufs-Einstellung liegen
  // aber im Konto und gelten auf jedem Geraet.) Deshalb stehen Sprachwahl
  // und Sprachvorschlag in verschiedenen Zonen.
  "einst.zoneGeraet": "Für dich.",
  "einst.zoneFolgen": "Gerät und Zugang.",
  "einst.gruppeGemeinsam": "Gemeinsam ändern",
  "einst.gruppeGeraet": "Dieses Gerät",
  /* L3 · Rechtliche Wege. Die Texte liegen auf der Apex-Domain (44c/44d);
     hier stehen nur die Beschriftungen — die Adressen in core/ui/rechtliches.js. */
  "recht.gruppe": "Rechtliches",
  "recht.impressum": "Impressum",
  "recht.datenschutz": "Datenschutz",
  // 3.4 · Zwei Hinweise zu einem: was die Begleitung spricht UND wie weit
  // die eigene Wahl reicht.
  "einst.spracheHinweis": "Die Begleitung spricht {sprache}. Deine Wahl hier gilt für dich, auf allen deinen Geräten.",
  // 3.3 · Der Hinweis steht direkt an der Zeile, auf die er sich bezieht.
  "einst.sprachvorschlagHinweis": "Der Vorschlag landet in der Agenda im gemeinsamen Raum — {partner} stimmt dort zu.",
  // 3.7 · Statt System-Rückfrage: die Zeile klappt auf und nennt die Zahl.
  "verlauf.loeschAnzahl": "{n} aufbewahrte Verläufe liegen in deinem Raum. Das lässt sich nicht rückgängig machen.",
  "verlauf.loeschKeine": "Es liegen keine aufbewahrten Verläufe in deinem Raum.",
  "verlauf.loeschJa": "Ja, alle löschen",
  "paarspr.agendaKopf": "Sprache der Begleitung",
  // PWA (M1): Manifest & Home-Bildschirm
  "pwa.name": "raumzuzweit",
  "pwa.kurzname": "raumzuzweit",
  "pwa.beschreibung": "KI-gestützte Paarbegleitung: ein eigener Reflexionsraum für jede und jeden \u2014 geteilt wird nur, was du ausdrücklich freigibst.",
  "pwa.updateVerfuegbar": "Eine neue Version ist bereit.",
  "pwa.neuLaden": "Neu laden",
  "pwa.push": "Benachrichtigungen",
  "pwa.pushTitel": "raumzuzweit",
  "pwa.pushText": "Es gibt Neues in eurem gemeinsamen Raum.",
};
