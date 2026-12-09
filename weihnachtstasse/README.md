# goodie4you – Weihnachtstasse (neuer Artikel)

Alles für den neuen Artikel **Personalisierte Weihnachtstasse** auf Basis der Print-Labs **„Steingut Mug White“**
(Steingut, weiße Sprenkelglasur, Tonfuß, 360 ml, Faserlaser-Gravur vorne): Listing-Text, 8 Listingbilder,
4 Gravur-Designs und Gravurdateien. Look wie die Social-Ads (Playfair Display + DM Sans, Creme/Schwarz).

| Datei / Ordner | Inhalt |
|---|---|
| `LISTING.md` | Titel, 13 Tags, Beschreibung, Personalisierungs-Hinweis, Varianten, Alt-Texte |
| `export/` | 8 Listingbilder, 2000 × 2000 px JPG, in Upload-Reihenfolge |
| `druckdateien/` | Beispiel-Gravurdateien je Design (591 × 520 px, 300 DPI, PNG transparent, Name „Lena“) |
| `designs.js` | Die 4 Gravur-Designs als SVG (Wunschtext mit Herz, Winterwald, Plätzchenzeit, Rentier) |
| `mug.html` | 3D-Mockup der Steingut-Tasse (three.js), z. B. `mug.html?design=rentier&name=Mia&zoom=2` |
| `listing.html`, `listing.js` | Layout und Texte der Listingbilder |
| `print.html` | Vorschau Gravurdatei, z. B. `print.html?design=plaetzchen&name=Paul&year=2026` |
| `export.js` | Rendert alles neu |

## Gravurdatei (Print-Labs-Vorgabe)

- Gravurfläche „front“: **591 × 520 px bei 300 DPI** (≈ 50 × 44 mm), Format **PNG**.
- Einfarbig: Schwarz = wird graviert, Hintergrund transparent. Keine Farben, keine Verläufe.
- Linien mindestens ~6 px (≈ 0,5 mm), kleinste Schrift ~28 px, damit die Gravur sauber wird.
- Jedes Motiv wird automatisch so groß wie möglich und mittig in die Gravurfläche gesetzt (Rand 16 px ≈ 1,4 mm). Lange Namen werden kleiner gesetzt (getestet bis „Oma & Opa Müller“, 16 Zeichen).
- In allen Mockups sitzt die Gravur mittig von vorn (Henkel rechts).

| Design | Inhalt |
|---|---|
| Wunschtext | Freier Text (bis 3 Zeilen, Umbruch mit „/“) · Herz · Sterne |
| Winterwald | „Frohe Weihnachten“ · Name · Jahr · Tannenwald |
| Plätzchenzeit | Lebkuchenstern mit Zuckerguss · „Plätzchen-Profi“ · Name · „Weihnachten 2026“ |
| Rentier | Rentier (Line-Art) · Name · „Frohe Weihnachten 2026“ |

Alle Motive sind eigene Vektorzeichnungen, keine fremden Figuren oder Marken.

## Neu rendern / Kunden-Druckdatei

```bash
cd weihnachtstasse
node export.js                                   # alle Bilder + Beispiel-Druckdateien
node export.js 1 4                               # nur Listingbild 1 und 4
node export.js druck winterwald "Familie Weber" 2026   # Gravurdatei für eine Bestellung
node export.js druck wunschtext "Beste Mama/der Welt"   # Wunschtext, „/“ = Zeilenumbruch
```

Benötigt Node und Playwright mit Chromium. three.js liegt unter `vendor/` (MIT-Lizenz). Schrift Amatic SC (SIL Open Font License) für das Design „herz“.

**Seit 12/2026 gibt es nur noch ein Design: `herz`** (Wunschtext in Handschrift-Großbuchstaben + Herz, nach Referenzfoto) in 3 Farben: Weiß, Grau, Schwarz (`mug.html?design=herz&name=Beste/Mama&color=grau`). Kunden-Gravurdatei: `node export.js druck herz "Beste/Oma"`.

## Vor dem Veröffentlichen prüfen ⚠

- **Gravurfarbe im Mockup** ist angenommen (warmes Dunkelbraun). Wie die Faserlaser-Gravur auf dieser Glasur
  wirklich aussieht, an einer Mustertasse prüfen und ggf. `INK` in `mug.html` anpassen.
- **Form und Maße der 3D-Tasse** sind dem Produktfoto nachempfunden, nicht vermessen. Sobald eine echte Tasse da ist,
  echte Fotos als Bild 1 oder 2 ergänzen.
- **Preis, Produktionszeit, letzter Bestelltag vor Weihnachten** in `LISTING.md` eintragen (Einkauf 6,77 €).
- **Geschenkbox** (Print-Labs-Extra „Tassen-Geschenkbox rosa“) nur erwähnen, wenn ihr sie anbietet.
