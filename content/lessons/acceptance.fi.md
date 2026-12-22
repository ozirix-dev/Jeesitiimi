---
lang: fi
id: acceptance
slug: hyvaksyminen
title: "Kokeile rajoja ja virheestä palautumista"
goal: "Varmista tuloksen päivittyminen sekä linkkien toiminta ilman hiirtä."
status: published
check:
  prompt: "Mitä peräkkäiset lähetykset koettelevat?"
  answer: 0
  options:
    - ["Korvautuuko aiempi viesti uudella?","Yksittäinen lataus voi peittää vanhan tilan jäämisen."]
    - ["Muuttuuko Git-historia?","Lomake muuttaa vain paikallista näkymää."]
    - ["Onko DNS päivitetty?","Tiedosto toimii paikallisesti."]
---

## Harjoitus

Täytä hyväksymistaulukko syötteillä 1, 4, 5, 9, 0, 04, 4e0, 1.5, tyhjä sekä välilyönnein ympäröity 2. Kokeile samassa välilehdessä järjestystä 5, tyhjä, 4. Käytä vain sarkainta, kirjoittamista ja Enteriä.

Avaa vanha kirjanmerkki ja aktivoi Trail details. Tarkista kohde sekä näkyvä kohdistus. Toista koe 320 CSS-pikselin leveydellä. Merkitse jokainen ajamatta jäänyt testi avoimeksi.

## Tarkista tulos

Kirjaa vastaus jokaisen lähetyksen jälkeen. Tarkista erityisesti, poistuuko aiempi virhe. Näkyykö painike sivua vaakasuunnassa vierittämättä?

<details><summary>Vertaa malliratkaisuun</summary><p>1, 4 ja välilyönnein ympäröity 2 antavat Available. 5 ja 9 antavat Full. Loput ovat Invalid. Peräkkäiset tulokset ovat Full, Invalid ja Available.</p></details>

[Lue lisää · www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
