---
lang: fi
id: semantics
slug: rakenne
title: "Jäsennä retkisivu HTML:llä"
goal: "Tee sivun rakenne ymmärrettäväksi myös ilman värejä ja kirjasinkokoja."
status: published
check:
  prompt: "Mikä määrittää tässä alaotsikon tason?"
  answer: 1
  options:
    - ["Haluttu tekstikoko","Ulkoasu voidaan valita tyylisäännöllä."]
    - ["Suhde pääotsikkoon","Reitti kuuluu suoraan sivun pääotsikon alle."]
    - ["Otsikon sanamäärä","Otsikon pituus ei määrää hierarkiaa."]
---

## Harjoitus

Tallenna **trail.html** uuteen kansioon. Säilytä alkuperäinen ja muokkaa kopiota. Avaa se Bravessa. Etsi lähteestä sivun nimi, pääsisältö, pääotsikko ja reitin otsikko.

Reitti on pääotsikon välitön alakohta. Vaihda sen molemmat h3-tagit h2-tageiksi. Säilytä section-elementin tunniste route. Kirjoita paperille pelkät otsikot sisennettynä.

## Tarkista tulos

Näkyykö Trail guide -otsikon alla Lake trail? Avaa Find the route. Osoitteen loppuun tulee #route. Jos linkki ei löydä kohdetta, vertaa href- ja id-arvoja myös kirjainkoon osalta.

<details><summary>Vertaa malliratkaisuun</summary><p>Sivun nimi kertoo välilehden sisällön. Pääotsikko on h1 ja sen suora alakohta h2. Otsikon kokoa voi myöhemmin muuttaa CSS:llä.</p></details>

[Lue lisää · www.w3.org](https://www.w3.org/WAI/tutorials/page-structure/headings/)
