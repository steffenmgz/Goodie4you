// Etsy-/Shop-Listingbilder Weihnachtstasse (2000 × 2000 px)
// Produkt: Print-Labs „Steingut Mug White“ – Sprenkelglasur, Tonfuß, Faserlaser-Gravur vorne, 360 ml
// mug: "design|Name|Drehung|Zoom" – Drehung immer 0 = Gravur mittig von vorn, Henkel rechts; Zoom > 0 = Nahaufnahme
// headline: _Text_ = kursiv, | = Zeilenumbruch

// Seit 12/2026 nur noch EIN Design: „herz“ (Wunschtext in Handschrift-Großbuchstaben + Herz, nach Referenzfoto)
window.LISTING = [
  { id: 1, layout: 'hero', mug: 'herz|Dein/Wunschtext|0|1.18',
    kicker: 'Personalisierte Weihnachtstasse', headline: 'Dein Wunschtext.|_Mit Herz graviert._',
    chips: ['Lasergravur', '360 ml', 'Spülmaschinengeeignet'] },

  { id: 2, layout: 'trio', mugs: ['herz|Lieblings/mensch|0', 'herz|Beste/Mama|0', 'herz|Frohe/Weihnachten|0', 'herz|Lena/2026|0'],
    labels: ['Lieblingsmensch', 'Beste Mama', 'Frohe Weihnachten', 'Name & Jahr'], small: 'Idee',
    kicker: 'Dein Text, deine Tasse', headline: 'Was soll auf _deiner_ Tasse stehen?' },

  { id: 3, layout: 'detail', mug: 'herz|Lieblings/mensch|0|2',
    kicker: 'Lasergravur', headline: 'Dauerhaft|_graviert._',
    sub: 'Dein Text wird mit dem Laser direkt in die Glasur graviert – nichts blättert ab, auch nicht in der Spülmaschine.' },

  { id: 6, layout: 'steps', mug: 'herz|Beste/Oma|0',
    kicker: 'So einfach geht’s', headline: 'In 3 Schritten zu|_deiner Tasse._',
    steps: [['Text ausdenken', 'Bis zu 3 Zeilen – z. B. ein Name, „Beste Oma“ oder „Lieblingsmensch“.'],
            ['Text eintragen', 'Ins Personalisierungsfeld, Zeilenumbruch mit „/“.'],
            ['Wir gravieren & versenden', 'Mit dem Laser graviert, sicher verpackt.']] },

  { id: 7, layout: 'details', mug: 'herz|Dein/Wunschtext|0',
    kicker: 'Details', headline: 'Steingut-Tasse|_mit Charakter._',
    facts: [['360 ml', 'Fassungsvermögen'], ['Steingut-Keramik', 'weiße Sprenkelglasur, naturbelassener Tonfuß'],
            ['Lasergravur', 'dauerhaft, Gravurfläche ca. 5 × 4,4 cm'], ['Spülmaschinengeeignet', 'laut Hersteller'],
            ['326 g', 'schwer & wertig in der Hand']] },

  { id: 8, layout: 'family', mugs: ['herz|Mama|0', 'herz|Papa|0', 'herz|Lena|0', 'herz|Paul|0'],
    kicker: 'Geschenkidee', headline: 'Für die _ganze Familie._',
    sub: 'Als Wichtelgeschenk, für den Adventskalender oder unter den Baum.' },
];
