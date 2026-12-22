---
lang: fi
id: guard
slug: rajat
title: "Tarkista viimeinen paikka"
goal: "Osoita, miksi täsmälleen saatavuuden kokoinen pyyntö onnistuu."
status: published
check:
  prompt: "Mikä syöte paljastaa vertailuvirheen?"
  answer: 1
  options:
    - ["Yksi pyyntö, ei paikkoja","Molemmat ehdot estävät tämän."]
    - ["Yksi pyyntö, yksi paikka","Ehtojen ero näkyy yhtäsuuruudessa."]
    - ["Tyhjä syöte","Tämä pysähtyy jo ennen vertailua."]
---

## Harjoitus

Lisää kolme kutsua tiedoston loppuun. Ennusta tulokset ennen ajoa. Vaihda hetkeksi vertailu count > available muotoon count >= available. Käännä ja vertaa uutta tulosta edelliseen. Palauta oikea ehto.

```typescript
console.log(seats("1", 0));
console.log(seats("1", 1));
console.log(seats("1", 2));
```

## Tarkista tulos

Vain tasatilanne muuttuu näissä kolmessa kokeessa. Jos kaikki tulokset pysyvät samoina, varmista että ajat juuri uudelleen käännettyä tiedostoa.

<details><summary>Vertaa malliratkaisuun</summary><p>Nolla jäljellä on onnistunut varaus. Täysi retki ennen pyyntöä on eri tilanne.</p></details>
