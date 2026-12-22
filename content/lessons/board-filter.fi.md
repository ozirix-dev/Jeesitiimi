---
lang: fi
id: board-filter
slug: jarjestys
title: "Valitse ja järjestä lähdöt"
goal: "Toteuta näkymä, joka säilyttää alkuperäisen aineiston koskemattomana."
status: published
check:
  prompt: "Mitä riskiä alkuperäisen taulukon järjestäminen aiheuttaa?"
  answer: 0
  options:
    - ["Toinen näkymä voi saada muuttuneen lähtöjärjestyksen.","Sama taulukko voi olla usean toiminnon käytössä."]
    - ["Portin nimi vaihtuu.","Järjestäminen ei muuta rivien sisältöä."]
    - ["Sivun osoite tyhjenee.","Taulukon järjestys ei hallitse selainhistoriaa."]
---

## Harjoitus

Muuta select kohdassa TODO 2. Jokaisella rivillä on aika, portti ja reitin nimi. Suodata ensin uuteen taulukkoon. Järjestä tulos ajan mukaan ja tasatilanteessa nimen mukaan. Tässä aineistossa ajat ovat saman päivän nollatäytteisiä kellonaikoja ja nimet englanninkielisiä.

Tee valinta myös kaikkien lähtöjen tapauksessa uuteen taulukkoon. Kokeile B:tä, C:tä ja kaikkia tässä järjestyksessä.

```javascript
const byTime = (a, b) => a[0].localeCompare(b[0]) || a[2].localeCompare(b[2]);
```

## Tarkista tulos

Run checks näyttää PASS, vaikka käyttöliittymä on vielä kesken. Etsi tarkistuksesta kohta, joka vertaa alkuperäistä aineistoa ennen ja jälkeen kutsujen.

<details><summary>Vertaa malliratkaisuun</summary><p>Suodatus tekee uuden taulukon järjestämistä varten. Molemmat 10.30 lähdöt säilyvät. Lake tulee ennen Ridgeä. Tyhjä C palauttaa tyhjän taulukon.</p></details>
