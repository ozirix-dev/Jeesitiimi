---
lang: fi
id: board-state
slug: portin-luku
title: "Lue portti yksiselitteisesti"
goal: "Estä ristiriitaisia linkkejä valitsemasta porttia sattumanvaraisesti."
status: published
check:
  prompt: "Miksi pelkkä ensimmäisen arvon luku ei riitä?"
  answer: 1
  options:
    - ["Se järjestää lähdöt väärin.","Nimen lukeminen ja järjestäminen ovat erillisiä vaiheita."]
    - ["Se hävittää tiedon toisesta valinnasta.","Sääntö koskee myös arvojen lukumäärää."]
    - ["Se estää tyhjän portin.","C on sallittu arvo myös ilman lähtöjä."]
---

## Harjoitus

Korjaa gateFrom kohdassa TODO 1. Funktio saa merkkijonon, jossa on alussa risuaita, tai tyhjän merkkijonon. Poista ensimmäinen merkki ja lue kaikki gate-arvot. Hyväksy vain yksi arvo joukosta all, A, B ja C. Muut parametrit eivät vaikuta. Epäselvä syöte avaa kaikki lähdöt.

Testaa alla olevat tapaukset. Älä muuta linkkejä virheellisen syötteen mukaisiksi.

```text
#gate=B              B
#gate=b              all
#gate=A&gate=C       all
#lang=fi&gate=C      C
```

## Tarkista tulos

Run checks etenee nyt virheeseen Selection. Kokeile lisäksi tunnistetta #gate=A&gate=A. Myös sama arvo kahdesti on epäselvä.

<details><summary>Vertaa malliratkaisuun</summary><p>Käytä URLSearchParams-olion getAll-metodia. Tutki ensin taulukon pituus ja vasta sitten ensimmäisen alkion sallittavuus. Rajaa kirjainkoko tarkasti.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/getAll)
