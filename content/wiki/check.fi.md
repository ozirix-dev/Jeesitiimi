---
id: check
lang: fi
title: Tarkistus
summary: Tarkistus on tiettyyn versioon kohdistettu koe, jolla on rajattu tavoite ja yksiselitteinen tulos.
status: published
level: beginner
topics:
  - automation
synonyms:
  - check
  - tarkistusajo
  - status check
related:
  - ci
  - assertion
  - acceptance-criteria
sources:
  - title: GitHub – About status checks
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tarkistus on rajattu koe, joka kohdistuu tiettyyn revisioon ja tuottaa tuloksen:
onnistui, epäonnistui tai keskeytyi.

## Selkokielellä

Tarkistus on kuin leima passissa. Se kertoo, että juuri tämä versio kävi juuri
tässä tarkastuksessa. Toisen version leima ei siirry mukana.

## Teknisemmin

Tarkistuksella on:

| Ominaisuus | Merkitys |
| --- | --- |
| Kohde | Revisio, jota tarkistus koskee |
| Rajaus | Mitä tarkistetaan ja mitä ei |
| Tulos | Onnistui, epäonnistui, keskeytyi |
| Kesto | Kuinka kauan tarkistus kesti |
| Näyttö | Lokit ja tulosteet |

Tärkeä ero: "ajettu" ja "läpäisty" ovat eri asioita. Ajo voi epäonnistua
infrastruktuurin vuoksi ennen kuin yhtään testiä suoritettiin. Silloin tulos ei
kerro koodista mitään.

Tarkistus pitää aina lukea suhteessa siihen, mitä se kattaa. Testi, joka kattaa
vain Markdownin, ei todista sivuston rakenteesta mitään.

## Käytännön esimerkki

```bash
gh pr checks 19
```

Tuloste kertoo, mitkä tarkistukset ovat valmiita ja mitkä vielä kesken. Pelkkä
vihreä väri ei kerro, mitä tarkistettiin.

## Yleisimmät virhekäsitykset

- **"Vihreä tarkistus tarkoittaa valmista."** Se tarkoittaa, että kyseinen rajattu
  koe meni läpi.
- **"Epäonnistunut tarkistus johtuu aina koodista."** Myös ympäristö voi
  epäonnistua.
- **"Tarkistuksen voi siirtää toiselle revisiolle."** Tulos on sidottu revisioon.

## Aiheeseen liittyvät käsitteet

Tarkistus liittyy jatkuvaan integraatioon, testiväitteeseen ja hyväksymisehtoihin.

## Lähteet

- GitHubin ohje kuvaa tilatarkistukset ja niiden sitomisen revisioon.
- Fowlerin CI-artikkeli kuvaa palautteen merkityksen.
