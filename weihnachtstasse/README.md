# goodie4you – Weihnachtstasse (neuer Artikel)

Alles für den neuen Artikel **Personalisierte Weihnachtstasse**: Listing-Text, 8 Listingbilder, 3 Designs und
Druckdateien. Gleicher Look wie die Social-Ads (Playfair Display + DM Sans, Creme/Schwarz).

| Datei / Ordner | Inhalt |
|---|---|
| `LISTING.md` | Titel, 13 Tags, Beschreibung, Personalisierungs-Hinweis, Varianten, Alt-Texte |
| `export/` | 8 Listingbilder, 2000 × 2000 px JPG, in Upload-Reihenfolge |
| `druckdateien/` | Beispiel-Druckdateien je Design (2700 × 1100 px PNG, transparent, Name „Lena“) |
| `designs.js` | Die 3 Designs als SVG (Winterwald, Plätzchenzeit, Rentier) – hier Texte/Farben ändern |
| `mug.html` | 3D-Tassen-Mockup (three.js), z. B. `mug.html?design=rentier&name=Mia&side=B` |
| `listing.html`, `listing.js` | Layout und Texte der Listingbilder |
| `print.html` | Druckdatei-Vorschau, z. B. `print.html?design=plaetzchen&name=Paul&year=2026` |
| `export.js` | Rendert alles neu |

## Designs

Druckbereich Rundumdruck 2700 × 1100 px. Henkel an der Naht (linker/rechter Rand):
linke Hälfte = Seite A (Name + Jahr), rechte Hälfte = Seite B (Wintergruß). Lange Namen werden automatisch kleiner gesetzt.

| Design | Seite A | Seite B |
|---|---|---|
| Winterwald | „Frohe Weihnachten“ · Name · Jahr, Tannenwald unten | Stern · „Winterzauber“ · „Kakao · Kerzen · Kuschelzeit“ |
| Plätzchenzeit | „Plätzchen-Profi“ · Name · „Weihnachten 2026“, Lebkuchensterne | Großer Lebkuchenstern · „Naschen erlaubt“ |
| Rentier | Rentier (Line-Art, rote Nase) · Name · „Frohe Weihnachten 2026“ | „Fröhlich & festlich“ mit Sternen |

Alle Motive sind eigene Vektorzeichnungen, keine fremden Figuren oder Marken.

## Neu rendern / Kunden-Druckdatei

```bash
cd weihnachtstasse
node export.js                                   # alle Bilder + Beispiel-Druckdateien
node export.js 1 4                               # nur Listingbild 1 und 4
node export.js druck winterwald "Familie Weber" 2026   # Druckdatei für eine Bestellung
```

Benötigt Node und Playwright mit Chromium. three.js liegt unter `vendor/` (MIT-Lizenz).

## Vor dem Veröffentlichen prüfen ⚠

- **Printify-Druckbereich**: Die Druckdateien sind auf 2700 × 1100 px angelegt. Bitte mit dem Printify-Produkt
  abgleichen (MLB-Tassen nutzen Provider 30 / Blueprint 441) und ggf. in `designs.js` (W/H) anpassen.
- **Technische Angaben** (330 ml, Ø 8,2 × 9,5 cm, spülmaschinen-/mikrowellengeeignet) in Bild 7 und der
  Beschreibung mit dem Produktdatenblatt abgleichen; Texte stehen in `listing.js` bzw. `LISTING.md`.
- **Preis, Produktionszeit, letzter Bestelltag vor Weihnachten** in `LISTING.md` eintragen.
- Die Tassen in den Bildern sind 3D-Renderings, keine Fotos. Sobald eine echte Mustertasse da ist, sollte ein
  echtes Foto als Bild 1 oder 2 dazu.
