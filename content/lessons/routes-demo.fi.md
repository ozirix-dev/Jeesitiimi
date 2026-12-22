---
lang: fi
id: routes-demo
slug: muuton-naytto
title: "Luovuta tarkistin ja muuttopäätös"
goal: "Todista, että uusi reittivirhe estää hyväksynnän myös vanhojen testien jälkeen."
status: published
check:
  prompt: "Mitä pelkkä paikallinen OK ei todista?"
  answer: 0
  options:
    - ["Julkaistun palvelun todellista vastausta.","Tarkistin käyttää mukana annettua sivulistaa."]
    - ["Onko mallissa sääntöä itseensä.","Itsensä kohteeksi asettava sääntö havaitaan silmukkana."]
    - ["Päätyykö mallin polku tunnettuun sivuun.","Tämä on yksi OK-tuloksen ehdoista."]
---

## Itsenäinen näyttö

Lisää vaadittu kirjanmerkki /winter. Tee kolme erillistä koetta korjatulla aineistolla. Jätä sääntö pois, ohjaa osoite itseensä ja ohjaa se lopuksi tilapäisesti suoraan sivulle /trails. Tallenna polkujäljet sekä paluukoodit.

Lisää koe, jossa kaksi ohjausta päättyy puuttuvaan sivuun. Kirjaa, kumpi tila on ensisijainen. Luovuta tarkistin, ehdotettu sääntöteksti, kokeet ja lista asioista, jotka jäävät todellisessa palvelussa varmennettaviksi. Älä julkaise.

## Tarkista tulos

Mallitiedosto kattaa alkuperäiset seitsemän lähtöä. Näytä uusi koe erikseen. Varmista kohdesivun sisällöllinen sopivuus ja koodi myös käsin. Työkalu ei avaa sivuja.

<details><summary>Vertaa malliratkaisuun</summary><p>Uusi osoite tuottaa MISSING ja 1, LOOP ja 1 sekä OK ja 0. Puuttuva päätepiste voittaa ketjuvaroituksen. Oikeassa ympäristössä pitäisi vielä tarkistaa HTTP-koodi, Location-otsake ja kohdesisältö.</p></details>
