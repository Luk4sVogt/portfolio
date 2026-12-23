// Texte und Daten der Case Study. Umfragewerte, Aussagen, Personas, Pain Points, Anforderungen
// und Testbeobachtungen stammen aus der ursprünglichen Case Study (Figma-PDF).
window.INHALT = {

  umfrage: [
    { frage: 'Wie oft pro Woche kochst du?', text: 'Neun von zehn stehen mindestens dreimal pro Woche in der Küche. Die Frage „Was koche ich?“ kommt also ständig wieder.',
      gruppen: [['1 bis 2 Mal', 1], ['3 bis 4 Mal', 7], ['Täglich', 2]] },
    { frage: 'Wie lange pro Mahlzeit?', text: 'Sieben von zehn kochen 30 oder 45 Minuten. Deshalb steht die Kochzeit in Cookey an jedem Gericht und lässt sich filtern.',
      gruppen: [['Unter 15 Minuten', 1], ['15 Minuten', 2], ['30 Minuten', 4], ['45 Minuten', 3]] },
    { frage: 'Wie planst du gerade?', text: 'Nur eine Person plant gar nicht. Alle anderen haben ein System, aber jedes sieht anders aus. Der Bedarf ist da, es fehlt der gemeinsame Ort.',
      gruppen: [['Gar nicht, spontan', 1], ['Handschriftlich', 1], ['Notizen-App', 3], ['Rezept-Apps', 3], ['Anders', 2]] },
  ],

  stimmen: [
    ['Ich muss ständig zwischen Zutaten, Mengen und Zubereitung scrollen.', 'Im Kochmodus stehen die Mengen direkt beim Schritt.', 'topfi'],
    ['Manchmal fehlt mir nur eine Zutat für ein Gericht.', 'Die Einkaufsliste füllt sich aus dem Plan und zieht ab, was noch im Vorrat ist.', 'korb'],
    ['Rezepte sind oft schwierig aus Videos zu extrahieren.', 'Gerichte lassen sich importieren und bekommen denselben Aufbau wie alle anderen.', 'import'],
    ['Die unterschiedlichen Apps und Seiten sind nicht einheitlich, zum Beispiel bei Sprache und Mengenangaben.', 'Jedes Rezept ist gleich aufgebaut: Zutaten, Schritte, Nährwerte.', 'liste'],
    ['Es sind oft keine Nährwertangaben vorhanden.', 'Kalorien stehen auf der Karte, alles Weitere im Rezept unter „Nährwerte“.', 'flamme'],
    ['Mir fehlen oft Preisangaben zu den Gerichten.', 'Der Preis pro Portion steht direkt beim Gericht.', 'euro'],
    ['Meine Gerichte muss ich extra in meine Kalorien-App einfügen.', 'Was im Plan steht, zählt im Profil automatisch mit.', 'profil'],
    ['Ich habe etliche Shorts auf YouTube geliked, um sie nachzumachen, aber keins davon je gekocht.', 'Beim Entdecken liegt „Einplanen“ gleich neben „Ins Kochbuch“.', 'planen'],
    ['Manchmal hat man nicht alles da und muss improvisieren.', 'Vorräte markieren, dann schlägt Cookey passende Gerichte vor.', 'vorrat'],
  ],

  personen: [
    { id: 'julia', name: 'Julia', rolle: 'Die multitaskingfähige Mama', wer: '34, Marketingassistentin, alleinerziehend',
      text: 'Pendelt täglich und jongliert Job, Haushalt und Sohn Liam. Abends ist wenig Energie übrig, trotzdem soll es gesund und abwechslungsreich sein.', ziel: 'Die Frage „Was koche ich heute?“ soll wegfallen.', farbe: 'tomate' },
    { id: 'max', name: 'Max', rolle: 'Der zielstrebige Athlet', wer: '28, Softwareentwickler, ledig',
      text: 'Kennt sich mit Nährwerten bestens aus. Aber alles für mehrere Tage vorzuplanen und auszurechnen, frisst im Arbeitsalltag viel Zeit.', ziel: 'Mahlzeiten auf Makros abstimmen und für mehrere Tage vorkochen.', farbe: 'himmel' },
    { id: 'leon', name: 'Leon', rolle: 'Der pragmatische Sparfuchs', wer: '21, Student, wohnt in einer WG',
      text: 'Will satt werden, ohne viel auszugeben. Plant einmal pro Woche den Einkauf für das gemeinsame WG-Essen.', ziel: 'Günstig kochen, nichts wegwerfen, keine Spezialausrüstung.', farbe: 'kraut' },
    { id: 'felix', name: 'Felix', rolle: 'Der spontane Genussmensch', wer: '32, Projektingenieur, ledig',
      text: 'Lehnt feste Pläne und lange Listen ab. Improvisiert lieber mit dem, was er gerade im Supermarkt gefunden hat.', ziel: 'Schnell etwas Gutes aus dem kochen, was schon da ist.', farbe: 'butter' },
  ],

  // Pain Points aus dem Miro-Board. Drittes Feld: Persona, bei der der Punkt als Herausforderung steht.
  brett: [
    ['Planung', [['Kaum Zeit für Rezeptsuche', 'julia'], ['Spontan wird oft ungesund', 'julia'], ['Keine Einkaufsliste, Zutaten vergessen', 'julia'], ['Plant in Zug, Büro und zuhause', 'julia'], ['WG und Einkauf abstimmen', 'leon'], ['Wie lange hält Meal Prep?', 'max'], ['Kosten pro Gericht unklar', 'leon'], ['Eine Zutat fehlt, noch mal los', 'felix'], ['Rezepte von Hand umrechnen'], ['Rezepte über Plattformen verstreut']]],
    ['Kochen', [['Scrollen zwischen Zutaten und Anleitung'], ['Zu viele Schritte, zu viel Gerät', 'felix'], ['Anleitungen überfordern', 'leon'], ['Praxistipps fehlen'], ['Unklare Anleitungen'], ['Nur Grundausstattung da', 'leon'], ['Portionen unrealistisch']]],
    ['Rezepte verwalten', [['Passt selten zu den Makros', 'max'], ['Zu teuer oder zu aufwendig', 'leon'], ['Kindgerechtes ist schwer zu finden', 'julia'], ['Rezepte aus Videos abtippen'], ['Uneinheitliche Maße und Sprache'], ['Nährwerte fehlen'], ['Eigene Kreationen vergessen', 'felix']]],
    ['Persönliches', [['Laktoseintoleranz', 'max'], ['Meal Prep wird eintönig', 'max'], ['Saisonal kochen, nichts verschwenden'], ['„Was koche ich mit X?“', 'felix'], ['Keine Idee im richtigen Moment', 'felix']]],
  ],

  ketten: [
    ['Zeiteffiziente Person', 'Muss wissen, welche Gerichte schnell gehen.', 'Rezepte nach Zeit filtern und passende vorschlagen.', 'Filter „Zeit zum Kochen“', ['heute-filter', 0, 235, 390, 170]],
    ['Zeiteffiziente Person', 'Muss alle benötigten Zutaten im Überblick haben.', 'Einkaufslisten automatisch aus geplanten Rezepten erzeugen.', 'Automatische Einkaufsliste', ['heute-liste', 0, 455, 390, 170]],
    ['Zeiteffiziente Person', 'Muss Mahlzeiten mit freien Zeitfenstern abstimmen.', 'Mahlzeiten in einem Kalender planen.', 'Kalender auf dem Startbildschirm', ['heute-tage', 0, 225, 390, 170]],
    ['Alleinerziehend', 'Muss alltagstaugliche Rezepte trotz hoher Belastung planen können.', 'Einfache und effiziente Planung.', 'Plan in vier kurzen Schritten', ['heute-tage', 0, 40, 390, 170]],
    ['Pendler', 'Muss auch unterwegs auf die Planung zugreifen.', 'Daten synchronisieren und offline bereithalten.', 'Noch nicht umgesetzt', null],
  ],

  stufen: ['Skizze', 'Wireframe', 'High Fidelity', 'Heute'],
  screens: [
    ['plan', 'Tagesplan', [
      'Kalender, Tag und Bild stehen schon untereinander. Pfeile am Bild blättern durch die Gerichte.',
      'Frühstück, Mittag- und Abendessen bekommen einen Umschalter. So passt ein ganzer Tag auf eine Karte.',
      'Petrol zeigt, was aktiv ist. Tags geben schnelle Infos zum Gericht, und am Rand deutet sich das nächste an.',
      'Die Fläche nimmt die Farbe der Mahlzeit an. Beim Scrollen verschmelzen Kalender und Tag.']],
    ['entdecken', 'Entdecken', [
      'Zwei Ideen lagen nebeneinander: ein Gericht in groß oder viele Karten im Raster. Das hier ist die große.',
      'Das große Bild hat gewonnen. Kalorien, Zeit, Schwierigkeit und Preis stehen direkt darunter.',
      'Tags kommen dazu, und die beiden Knöpfe lassen sich jetzt auseinanderhalten: Kochbuch oder Plan.',
      'Der Screen macht nur noch eine Sache: Gerichte zeigen. Die Suche steckt hinter der Lupe.']],
    ['kochbuch', 'Kochbuch', [
      'Ein Raster mit Filter, Favoriten und Suche. „Entdecken“ sitzt unten neben dem Plus.',
      'Die Karten zeigen Kalorien und Zeit. Die Suche wird zum Feld, „Rezepte entdecken“ zum Hauptknopf.',
      'Hauptknopf ist jetzt „Rezept hinzufügen“. Entdecken wandert als Kompass nach oben.',
      'Graue Karten auf Weiß, damit das Essen leuchtet. Ein farbiger Punkt zeigt, zu welcher Mahlzeit es passt.']],
    ['kochen', 'Kochmodus', [
      'Die Zutaten hängen als Kreise direkt unter ihrem Schritt.',
      'Jeder Schritt nennt seine Mengen. Damit entfällt das Scrollen, über das im Interview geklagt wurde.',
      'Nach dem Test kommt Platz für ein Bild je Schritt dazu, zur Selbstkontrolle beim Kochen.',
      'Ein Schritt pro Bildschirm, in großer Schrift. Wer alles sehen will, tippt auf „Alle Schritte“.']],
  ],

  pfeil: [
    ['Skizze', 'Zwei Pfeile rahmen das Bild ein.', 'skizze-plan', 60, [351, 144]],
    ['Wireframe', 'Ein Pfeil bleibt, mitten auf dem Foto. So ging es in den Test.', 'wire-plan', 285, [335, 144]],
    ['High Fidelity', 'Pfeil weg, dafür ein schmaler Rand der nächsten Karte.', 'high-plan', 335, [366, 150]],
    ['Heute', 'Der Rand ist breiter und hat die Farbe der Mahlzeit.', 'heute-plan', 335, [366, 150]],
  ],

  befunde: [
    ['Viele überfliegen Infos und klicken sich zügig durch.', [
      ['wire-plan', 0, 555, 'Titel und Werte in einer Schriftgröße'],
      ['high-plan', 0, 560, 'Farbige Tags für die schnelle Info'],
      ['hero-mittag', 0, 440, 'Tags mit Icon, Titel deutlich größer']]],
    ['Manche Buttons waren nicht prominent genug und wurden spät gesehen.', [
      ['wire-plan', 0, 645, 'Grau auf Grau'],
      ['high-plan', 0, 640, 'Dunkles Petrol für die Hauptaktion'],
      ['hero-mittag', 0, 610, 'Mint, groß und mit Icon']]],
    ['„Rezepte entdecken“ wurde als zentrale Funktion gewünscht.', [
      ['wire-kochbuch', 0, 690, 'Versteckt im Kochbuch'],
      ['high-start', 0, 10, 'Direkt auf dem Startbildschirm'],
      ['hero-mittag', 0, 690, 'Eigener Platz in der Navigation']]],
    ['Bilder in der Kochanleitung helfen, sich selbst zu überprüfen.', [
      ['wire-kochen', 0, 95, 'Nur Text und Zutaten'],
      ['high-kochen', 0, 255, 'Platz für ein Bild je Schritt'],
      null]],
    ['In der Einkaufsliste wurden Löschen und Abhaken verwechselt.', [
      null,
      ['high-liste', 0, 90, 'Runde Kästchen zum Abhaken, Löschen ist aus der Zeile raus'],
      ['heute-liste', 0, 480, 'Links abhaken. Löschen erst nach Tipp auf die Menge']]],
  ],

  // Rolle: Name, Variable, Grundwert, Farbe, wo sie vorkommt
  rollen: [
    ['Planen', '--slot-plan', '--ck-orange-200', '#FFD0A1', 'Plan erstellen, leerer Start'],
    ['Frühstück', '--slot-fruehstueck', '--ck-butter-200', '#FBE6B4', 'Tagesplan, Entdecken, Kalenderpunkte'],
    ['Mittag', '--slot-mittag', '--ck-tomate-200', '#F9CFC0', 'Tagesplan, Entdecken, Kalenderpunkte'],
    ['Abend', '--slot-abend', '--ck-flieder-200', '#C3B7E9', 'Tagesplan, Entdecken, Kochmodus'],
    ['Kochbuch', '--slot-kochbuch', '--ck-rose-200', '#F6D0E1', 'Kochbuch, Rezept hinzufügen'],
    ['Einkaufen', '--slot-einkauf', '--ck-kraut-200', '#D0E5BA', 'Einkaufslisten, Einkaufstag'],
    ['Vorräte', '--slot-vorrat', '--ck-aqua-200', '#B4E4EA', 'Vorräte, Zutaten fotografieren'],
    ['Hauptknopf', '--cta', '--ck-mint-300', '#B5E5D1', 'Jede Hauptaktion, auf jeder Fläche'],
  ],

  aufgaben: [
    'Geh durch den Appstart',
    'Plane Essen für drei Tage',
    'Füge das Gericht von Montag auch am Donnerstag hinzu',
    'Erstelle eine neue Einkaufsliste',
    'Koche die „Vegane Bolognese“',
    'Du brauchst Inspiration: Finde ein neues Gericht',
  ],
};
