# Google Flow: echte Produktbilder Weihnachtstasse

Vorbereitet für die Zeit nach der Freigabe. Ich (Claude) habe in dieser Sitzung **keinen Zugriff auf Google Flow**.
Die Prompts unten können direkt in Flow (labs.google/flow) eingefügt werden. Sobald Flow mir verbunden ist,
erzeuge ich die Bilder selbst.

## Fertige Referenzbilder und Prompts

- `flow/`: Referenzbilder. Erzeugt mit `node flowrefs.js`.
  - `REF_tasse_*`: 3D-Tasse frontal auf Weiß
  - `REF_form_*`: Seitenansicht und Aufsicht
  - `REF_gravur_*`: Gravurmotiv schwarz auf Weiß, 1773 × 1560 px
- `flow/prompts.json`: der Grund-Prompt, die 6 Szenen A–F mit den passenden Referenzen und die Negativ-Liste.
- `flow.html`: alle Szenen als Karten mit Referenzbildern und einem Knopf zum Kopieren des Prompts.

## Vorgehen in Flow

1. Neues Projekt → **Bild erstellen**, Seitenverhältnis **Quadrat (1:1)**.
2. Als **Zutat / Referenzbild** hochladen:
   - die passende 3D-Ansicht frontal (z. B. `out/mugs/wunschtext_Dein-Wunschtext_0_1.18.png` oder ein Listingbild), damit Form, Sprenkel und Tonfuß stimmen
   - die Gravurdatei aus `druckdateien/`, damit Text und Motiv exakt übernommen werden
3. Prompt einfügen, 4 Varianten erzeugen, beste auswählen.
4. **Prüfen:** Text der Gravur buchstabengenau? Gravur mittig vorn, Henkel rechts? Tonfuß beige, Glasur weiß mit Sprenkeln?
   Falsche Buchstaben sind bei KI-Bildern häufig – solche Bilder nicht verwenden.

## Grund-Prompt (immer gleich)

> Product photo of a white speckled stoneware mug with an unglazed natural beige clay base and a slightly wavy glaze
> edge, 360 ml, rounded square handle on the right. Laser engraving centered on the front in a soft grey-taupe tone,
> exactly as in the reference artwork, crisp and legible, no extra text. Photorealistic, natural soft daylight from
> the left, shallow depth of field, warm cozy Christmas mood, high-end Etsy product photography, square format.

## Szenen (an den Grund-Prompt anhängen)

| Nr. | Für Listingbild | Szene |
|---|---|---|
| A | Bild 1 (Wunschtext) | On a light linen tablecloth next to a lit white candle, a small fir branch and dried white flowers, cream and beige tones, mug filled with hot cocoa and a little foam. |
| B | Bild 2 (alle Designs) | Four identical mugs in a row on a light wooden table, each with a different engraving from the references, cream background, minimal Christmas decoration. |
| C | Winterwald | On a windowsill with soft snow light outside, fairy lights out of focus in the background, a knitted cream blanket. |
| D | Plätzchenzeit | On a kitchen table with a plate of gingerbread star cookies and a cookie cutter, light dusting of flour, warm morning light. |
| E | Rentier | Held in two hands wearing a cream knitted sweater, close-up, Christmas tree bokeh in the background. |
| F | Geschenkidee | Next to a gift box with natural paper and a beige ribbon, tag left blank, Scandinavian Christmas styling. |

**Negativ / vermeiden:** no glossy colored print, no text other than the engraving, no logos, no extra handles,
no distorted letters, no dark brown engraving.

## Hinweise

- Die Gravurfarbe grau-taupe ist dem Foto derselben Tasse beim Mitbewerber nachempfunden.
- Etsy verlangt, dass Fotos den Artikel korrekt zeigen. KI-Bilder nur verwenden, wenn Tasse und Gravur
  dem echten Produkt entsprechen; am besten mit einem echten Foto der Mustertasse gegenprüfen.
