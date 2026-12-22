---
lang: fi
id: routes-parse
slug: saantorivi
title: "Jäsennä tuettu sääntörivi"
goal: "Pysäytä tarkistus epäselvään syötteeseen ennen reittien arviointia."
status: published
check:
  prompt: "Miksi tuntematonta muotoa ei ohiteta hiljaa?"
  answer: 0
  options:
    - ["Muuten raportti voi näyttää perusteetonta hyväksyntää.","Kaikkia sääntöjä ei olisi tutkittu."]
    - ["Jokainen jokeri on aina kielletty Pagesissa.","Rajaus kuuluu omaan työkaluun."]
    - ["Ohitus muuttaisi porttia.","Jäsentäjä käsittelee pelkkää tekstiä."]
---

## Harjoitus

Täydennä parse kohdassa TODO 1. Tyhjät rivit ja kokonaiset kommenttirivit ohitetaan jo. Vaadi tasan kolme kenttää, kaksi path-lausekkeen hyväksymää polkua ja tekstinä 301 tai 302. Muuten pysäytä käsittely virheellä, jonka viesti alkaa sanalla Unsupported.

Kokeile alla olevat rivit erikseen. Tämän työkalun rajauksen ulkopuolelle jäävät muun muassa ulkoiset osoitteet, jokerit, kyselymerkkijonot ja Pages Functions.

```text
/old /trails 301
/old /trails
/old /* 302
/old /trails 301 extra
```

## Tarkista tulos

Luokittele kukin rivi. Erota työkalulle tuntematon muoto palvelun virheestä. Pidä virheellisen syötteen koodi 2 erillään reittivirheen koodista 1.

<details><summary>Vertaa malliratkaisuun</summary><p>Ensimmäinen rivi on tuettu. Toisesta puuttuu koodi, kolmas sisältää jokerin ja viimeisessä on ylimääräinen kenttä. Tämän rajatun tarkistimen pitää pysähtyä niihin.</p></details>
