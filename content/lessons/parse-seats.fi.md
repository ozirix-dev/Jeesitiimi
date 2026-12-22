---
lang: fi
id: parse-seats
slug: jasennys
title: "Tarkista merkkijono ennen muunnosta"
goal: "Hylkää desimaalit, eksponenttimuoto ja tyhjä syöte menettämättä sallittuja välilyöntejä."
status: published
check:
  prompt: "Miksi tarkistaa molemmat merkkijonon päät?"
  answer: 2
  options:
    - ["Jotta desimaalit pyöristetään","Laskuri hylkää ne pyöristämättä."]
    - ["Jotta saatavuus kasvaisi","Syötteen tarkistus ei muuta kapasiteettia."]
    - ["Koko syötteen täytyy vastata ehtoa","Yksittäinen numero tekstin keskellä ei riitä."]
---

## Harjoitus

Korvaa seats-funktion ensimmäinen count-rivi alla olevalla lohkolla. Ensin poistat ympäröivät välilyönnit, sitten vaadit yhden numeron ja lopuksi muunnat sen. Käännä ja aja uudelleen samassa kansiossa.

```typescript
const text = raw.trim();
if (!/^[1-9]$/.test(text)) return { kind: "invalid" };
const count = Number(text);
```

## Tarkista tulos

Kokeile 4e0, 04, 1.5 sekä välilyönnein ympäröityä kakkosta. Ensimmäiset kolme hylätään. Jos 04 hyväksytään, varmista että testaat alkuperäistä siistittyä tekstiä ennen muunnosta.

<details><summary>Vertaa malliratkaisuun</summary><p>Muunnos hävittää tiedon alkuperäisestä kirjoitusasusta. Pelkkä kokonaislukutesti hyväksyisi myös luvuksi neljä muuntuvan eksponentin.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger)
