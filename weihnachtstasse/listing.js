// Etsy-/Shop-Listingbilder Weihnachtstasse (2000 × 2000 px)
// Produkt: Print-Labs „Steingut Mug White“ – Sprenkelglasur, Tonfuß, Faserlaser-Gravur vorne, 360 ml
// mug: "design|Name|Drehung|Zoom" – Drehung immer 0 = Gravur mittig von vorn, Henkel rechts; Zoom > 0 = Nahaufnahme
// headline: _Text_ = kursiv, | = Zeilenumbruch

// Seit 12/2026 nur noch EIN Design: „herz“ (Wunschtext in Handschrift-Großbuchstaben + Herz, nach Referenzfoto)
// in 3 Farben: weiss, grau, schwarz (5. Feld im mug-Spec, Standard weiss)
window.LISTING = [
  { id: 1, layout: 'hero', mug: 'herz|Dein/Wunschtext|0|1.18',
    kicker: 'Personalisierte Weihnachtstasse', headline: 'Dein Wunschtext.|_Mit Herz graviert._',
    chips: ['Lasergravur', '3 Farben', '360 ml', 'Spülmaschinengeeignet'] },

  { id: 2, layout: 'trio', mugs: ['herz|Lieblingsoma|0|0|grau', 'herz|Beste/Mama|0|0|weiss', 'herz|Bester/Papa|0|0|schwarz'],
    labels: ['Grau', 'Weiß', 'Schwarz'], smalls: ['Sprenkelglasur', 'Sprenkelglasur', 'Sprenkelglasur'],
    kicker: '3 Farben zur Wahl', headline: 'Welche wird _deine_ Lieblingstasse?' },

  { id: 3, layout: 'detail', mug: 'herz|Lieblings/mensch|0|2',
    kicker: 'Lasergravur', headline: 'Dauerhaft|_graviert._',
    sub: 'Dein Text wird mit dem Laser direkt in die Glasur graviert – nichts blättert ab, auch nicht in der Spülmaschine.' },

  { id: 6, layout: 'steps', mug: 'herz|Bester/Papa|0|0|schwarz',
    kicker: 'So einfach geht’s', headline: 'In 3 Schritten zu|_deiner Tasse._',
    steps: [['Farbe wählen', 'Weiß, Grau oder Schwarz – alle mit Sprenkeln und Tonfuß.'],
            ['Text eintragen', 'Bis zu 3 Zeilen ins Personalisierungsfeld, Zeilenumbruch mit „/“.'],
            ['Wir gravieren & versenden', 'Mit dem Laser graviert, sicher verpackt.']] },

  { id: 7, layout: 'details', mug: 'herz|Lieblingsoma|0|0|grau',
    kicker: 'Details', headline: 'Steingut-Tasse|_mit Charakter._',
    facts: [['360 ml', 'Fassungsvermögen'], ['3 Farben', 'Sprenkelglasur in Weiß, Grau oder Schwarz, naturbelassener Tonfuß'],
            ['Lasergravur', 'dauerhaft, Gravurfläche ca. 5 × 4,4 cm'], ['Spülmaschinengeeignet', 'laut Hersteller'],
            ['326 g', 'schwer & wertig in der Hand']] },

  { id: 8, layout: 'family', mugs: ['herz|Mama|0|0|weiss', 'herz|Papa|0|0|schwarz', 'herz|Lena|0|0|grau', 'herz|Paul|0|0|weiss'],
    kicker: 'Geschenkidee', headline: 'Für die _ganze Familie._',
    sub: 'Als Wichtelgeschenk, für den Adventskalender oder unter den Baum.' },
];
