---
lang: fi
id: render-result
slug: palaute
title: "Liitä laskuri käyttöliittymään"
goal: "Pidä käyttäjän syöte tekstinä ja näytä yksi ajantasainen vastaus."
status: published
check:
  prompt: "Mitä tapahtuu tyhjennettäessä?"
  answer: 2
  options:
    - ["Edellinen tulos säilytetään","Se antaisi vanhentunutta palautetta."]
    - ["Arvoksi arvataan yksi","Oletus vääristäisi käyttäjän pyyntöä."]
    - ["Näkyviin tulee invalid","Myös tyhjennys muuttaa kentän arvoa."]
---

## Harjoitus

Poista omasta ratkaisukopiostasi vain kokeilutulostukset. Säilytä seats ja describe. Lisää alla oleva koodi. Tee samaan kansioon index.html, johon lisäät seuraavan HTML-esimerkin. Käännä seats.ts ensimmäisen jakson komennolla. Avaa HTML Bravessa.

```typescript
const field = document.querySelector("input");
const result = document.querySelector("output");
if (field && result) {
  field.oninput = () => { result.textContent = describe(seats(field.value, 4)); };
}
```

```html
<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Seats</title>
<script defer src="seats.js"></script>
<label>Seats <input inputmode="numeric"></label>
<output></output></html>
```

## Tarkista tulos

Kokeile ensin 2 ja sitten virhettä. Edellinen onnistuminen ei saa jäädä näkyviin. Jos mitään ei tapahdu, tarkista skriptin nimi ja käännöksen onnistuminen.

<details><summary>Vertaa malliratkaisuun</summary><p>defer odottaa dokumentin jäsennystä. Kun syöte muuttuu, textContent korvaa aiemman tuloksen tekstinä.</p></details>
