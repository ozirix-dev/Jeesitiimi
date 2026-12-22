---
lang: fi
id: board-history
slug: historia
title: "Palauta tila selaimen historiasta"
goal: "Käsittele ensimmäinen lataus ja myöhemmät osoitteen muutokset samalla tavalla."
status: published
check:
  prompt: "Miksi tarvitaan myös ensimmäinen render-kutsu?"
  answer: 1
  options:
    - ["Se korvaa historian.","Piirtämisen ei tarvitse kirjoittaa osoitetta."]
    - ["Suoraan avattu osoite täytyy näyttää heti.","Pelkkä muutosten kuuntelu ei piirrä alkutilaa."]
    - ["Se lajittelee lähdedatan pysyvästi.","Valinnan kuuluu jättää lähde ennalleen."]
---

## Harjoitus

Liitä TODO 4:ssä hashchange-tapahtuma render-funktioon. Jätä sen jälkeen paikalleen ensimmäisen piirron tekevä kutsu. Vältä rinnakkaista muuttujaa valitulle portille.

Avaa B suoraan, käytä sarkainta ja Enteriä siirtyäksesi C:hen. Palaa Alt + vasen -yhdistelmällä ja etene Alt + oikea -yhdistelmällä. Tarkista jokaisessa vaiheessa osoite, lista ja tilaviesti.

```javascript
window.addEventListener("hashchange", render);
render();
```

## Tarkista tulos

Paluun jälkeen B:n kaksi lähtöä näkyvät kerran. Uusi eteneminen palauttaa tyhjän C:n. Päivitä sivu vielä kerran. Kirjaa mahdollinen ero selaimen ja oman koodin välillä.

<details><summary>Vertaa malliratkaisuun</summary><p>Anna linkkien muuttaa osoitetta normaalisti. Sama render lukee kulloisenkin osoitteen. Alkukutsu käsittelee suoraan avatun sivun.</p></details>
