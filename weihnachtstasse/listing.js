// Etsy-/Shop-Listingbilder Weihnachtstasse (2000 × 2000 px)
// Produkt: Print-Labs „Steingut Mug White“ – Sprenkelglasur, Tonfuß, Faserlaser-Gravur vorne, 360 ml
// mug: "design|Name|Drehung|Zoom" – Drehung in Grad (0 = Gravur mittig, Henkel rechts), Zoom > 0 = Nahaufnahme
// headline: _Text_ = kursiv, | = Zeilenumbruch

window.LISTING = [
  { id: 1, layout: 'hero', mug: 'wunschtext|Dein/Wunschtext|-8|1.18',
    kicker: 'Personalisierte Weihnachtstasse', headline: 'Dein Wunschtext.|_Mit Herz graviert._',
    chips: ['Lasergravur', '360 ml', 'Spülmaschinengeeignet'] },

  { id: 2, layout: 'trio', mugs: ['wunschtext|Lieblingsmensch|0', 'winterwald|Lena|0', 'plaetzchen|Paul|0', 'rentier|Mia|0'],
    labels: ['Wunschtext', 'Winterwald', 'Plätzchenzeit', 'Rentier'],
    kicker: '4 Designs zur Wahl', headline: 'Welche wird _deine_ Lieblingstasse?' },

  { id: 3, layout: 'detail', mug: 'winterwald|Lena|0|2',
    kicker: 'Lasergravur', headline: 'Dauerhaft|_graviert._',
    sub: 'Dein Name wird mit dem Laser direkt in die Glasur graviert – nichts blättert ab, auch nicht in der Spülmaschine.' },

  { id: 4, layout: 'feature', mug: 'plaetzchen|Paul|-12', mug2: 'plaetzchen|Paul|0|2.5', insetLabel: 'Gravur im Detail',
    kicker: 'Design Plätzchenzeit', headline: 'Für alle|_Plätzchen-Profis._',
    sub: 'Lebkuchenstern mit Zuckerguss, „Plätzchen-Profi“ und dein Name.' },

  { id: 5, layout: 'feature', mug: 'rentier|Mia|10', mug2: 'rentier|Mia|0|2.5', insetLabel: 'Gravur im Detail', flip: true,
    kicker: 'Design Rentier', headline: 'Schlicht, fein|_& festlich._',
    sub: 'Rentier in Line-Art mit Sternen – zeitlos für Groß und Klein.' },

  { id: 6, layout: 'steps', mug: 'winterwald|Familie Weber|-10',
    kicker: 'So einfach geht’s', headline: 'In 3 Schritten zu|_deiner Tasse._',
    steps: [['Design wählen', 'Wunschtext, Winterwald, Plätzchenzeit oder Rentier.'],
            ['Text eintragen', 'Name & Jahr oder dein Wunschtext ins Personalisierungsfeld.'],
            ['Wir gravieren & versenden', 'Mit dem Laser graviert, sicher verpackt.']] },

  { id: 7, layout: 'details', mug: 'rentier|Mia|-25',
    kicker: 'Details', headline: 'Steingut-Tasse|_mit Charakter._',
    facts: [['360 ml', 'Fassungsvermögen'], ['Steingut-Keramik', 'weiße Sprenkelglasur, naturbelassener Tonfuß'],
            ['Lasergravur', 'dauerhaft, Gravurfläche ca. 5 × 4,4 cm'], ['Spülmaschinengeeignet', 'laut Hersteller'],
            ['326 g', 'schwer & wertig in der Hand']] },

  { id: 8, layout: 'family', mugs: ['winterwald|Mama|-6', 'plaetzchen|Papa|-3', 'rentier|Lena|0', 'winterwald|Paul|4'],
    kicker: 'Geschenkidee', headline: 'Für die _ganze Familie._',
    sub: 'Als Wichtelgeschenk, für den Adventskalender oder unter den Baum.' },
];
