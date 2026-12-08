// Etsy-/Shop-Listingbilder Weihnachtstasse (2000 × 2000 px)
// mug: "design|Name|Seite|Drehung" – Seite A (Name) / B (Rückseite), Drehung in Grad
// headline: _Text_ = kursiv, | = Zeilenumbruch
// ⚠ Technische Angaben (Bild 7) vor dem Hochladen mit dem Printify-Produkt abgleichen.

window.LISTING = [
  { id: 1, layout: 'hero', mug: 'winterwald|Lena|A|-22',
    kicker: 'Personalisierte Weihnachtstasse', headline: 'Deine Tasse.|_Mit deinem Namen._',
    chips: ['3 Designs', 'Name + Jahr', 'Rundumdruck'] },

  { id: 2, layout: 'trio', mugs: ['winterwald|Lena|A|-10', 'plaetzchen|Paul|A|-10', 'rentier|Mia|A|-10'],
    labels: ['Winterwald', 'Plätzchenzeit', 'Rentier'],
    kicker: '3 Designs zur Wahl', headline: 'Welche wird _deine_ Lieblingstasse?' },

  { id: 3, layout: 'sides', mugs: ['winterwald|Lena|A|-8', 'winterwald|Lena|B|8'],
    labels: ['Vorderseite: dein Name', 'Rückseite: Wintergruß'],
    kicker: 'Beidseitig bedruckt · für Rechts- & Linkshänder', headline: 'Vorne dein Name,|_hinten ein Wintergruß._' },

  { id: 4, layout: 'feature', mug: 'plaetzchen|Paul|A|-18', mug2: 'plaetzchen|Paul|B|0',
    kicker: 'Design Plätzchenzeit', headline: 'Für alle|_Plätzchen-Profis._',
    sub: 'Lebkuchensterne, Herzen und „Naschen erlaubt“ auf der Rückseite.' },

  { id: 5, layout: 'feature', mug: 'rentier|Mia|A|18', mug2: 'rentier|Mia|B|0', flip: true,
    kicker: 'Design Rentier', headline: 'Schlicht, fein|_& festlich._',
    sub: 'Rentier in Line-Art mit rotem Näschen – zeitlos für Groß und Klein.' },

  { id: 6, layout: 'steps', mug: 'winterwald|Familie Weber|A|-15',
    kicker: 'So einfach geht’s', headline: 'In 3 Schritten zu|_deiner Tasse._',
    steps: [['Design wählen', 'Winterwald, Plätzchenzeit oder Rentier.'],
            ['Name & Jahr eintragen', 'Ins Personalisierungsfeld, z. B. „Lena, 2026“.'],
            ['Wir drucken & versenden', 'Hochwertiger Rundumdruck, sicher verpackt.']] },

  { id: 7, layout: 'details', mug: 'rentier|Mia|B|-12',
    kicker: 'Details', headline: 'Klassische|_Keramiktasse._',
    facts: [['330 ml', 'Fassungsvermögen (11 oz)'], ['Ø 8,2 × 9,5 cm', 'Durchmesser × Höhe'],
            ['Weiße Keramik', 'glänzende Oberfläche'], ['Rundumdruck', 'brillant & langlebig'],
            ['Spülmaschinen- & mikrowellengeeignet', 'laut Herstellerangabe']] },

  { id: 8, layout: 'family', mugs: ['winterwald|Mama|A|-12', 'plaetzchen|Papa|A|-6', 'rentier|Lena|A|0', 'winterwald|Paul|A|8'],
    kicker: 'Geschenkidee', headline: 'Für die _ganze Familie._',
    sub: 'Als Wichtelgeschenk, für den Adventskalender oder unter den Baum.' },
];
