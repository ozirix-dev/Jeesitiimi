---
lang: fi
id: board-view
slug: tilaviesti
title: "Päivitä lista, valinta ja tilaviesti"
goal: "Pidä näkyvä lista ja avustaville teknologioille välittyvä palaute yhtäpitävinä."
status: published
check:
  prompt: "Mikä paljastaa vanhojen rivien jäämisen näkymään?"
  answer: 2
  options:
    - ["Avaa lähdekoodi kerran.","Se ei osoita peräkkäisten päivitysten tulosta."]
    - ["Muuta testin odotusta.","Odotuksen muuttaminen voi peittää virheen."]
    - ["Piirrä sama näkymä kahdesti ja laske rivit.","Lisäävä päivitys tuplaa rivit."]
---

## Harjoitus

Korvaa TODO 3:ssa append kutsulla replaceChildren ja välitä sille taulukon alkiot erillisinä argumentteina. Säilytä rivien textContent-kirjoitus. Anna vain nykyisen portin linkille aria-current arvolla true. Poista ominaisuus muista linkeistä.

Kirjoita valmiiseen status-alueeseen portin nimi ja rivimäärä tai No departures. Kokeile toistaiseksi lataamalla jokainen osoite uudelleen. Älä siirrä kohdistusta pois linkistä.

## Tarkista tulos

Tarkista, että #gate=C jättää listan tyhjäksi ja antaa ymmärrettävän viestin. Kokeile kahdesti peräkkäin kutsua render tiedoston lopussa ja palauta yksi kutsu.

<details><summary>Vertaa malliratkaisuun</summary><p>replaceChildren(...items) korvaa myös vanhat rivit. Vertaa linkin hash-arvoa normalisoituun valintaan. Kun lista on tyhjä, jätä porttilinkit edelleen käyttöön.</p></details>

[Lue lisää · www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
