---
id: ci
lang: fi
title: Jatkuva integraatio
summary: Jatkuva integraatio rakentaa ja tarkistaa muutokset automaattisesti heti, kun ne yhdistetään yhteiseen haaraan.
status: published
level: beginner
topics:
  - automation
synonyms:
  - CI
  - continuous integration
  - jatkuva integrointi
related:
  - cd
  - check
  - assertion
sources:
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
  - title: GitHub – About status checks
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Jatkuva integraatio tarkoittaa, että jokainen muutos rakennetaan ja testataan
automaattisesti. Tulos liitetään tiettyyn revisioon.

## Selkokielellä

Jatkuva integraatio on kuin jokaisen muutoksen tarkastus portilla. Kukaan ei
pääse ohi huomaamatta, ja jokaisesta tarkastuksesta jää merkintä.

## Teknisemmin

Ketju koostuu yleensä:

| Vaihe | Tehtävä |
| --- | --- |
| Käynnistin | Push, muutosehdotus tai ajastus |
| Ympäristö | Kiinnitetty ajonaikainen versio |
| Asennus | Riippuvuuksien asennus lukitusta tiedostosta |
| Tarkistus | Testit, kääntö, linttaus |
| Tulos | Onnistui tai epäonnistui, liitettynä revisioon |

Tärkeä periaate: tulos pitää sitoa täsmälliseen revisioon. Jos tulos on "jostain
aiemmasta ajosta", se ei todista nykyisestä versiosta mitään.

CI ei korvaa katselmointia. Se tarkistaa sen, mitä on osattu tarkistaa
automaattisesti.

## Käytännön esimerkki

```bash
npm ci
npm test
npm run build
```

`npm ci` asentaa täsmälleen lukitun version. `npm install` voi päivittää
riippuvuuksia, mikä tekee tuloksesta vaikeasti toistettavan.

## Yleisimmät virhekäsitykset

- **"Vihreä CI tarkoittaa, että muutos on oikein."** Se tarkoittaa, että
  määritellyt tarkistukset menivät läpi.
- **"CI kannattaa ajaa uudelleen, kunnes se menee läpi."** Satunnainen vihreä
  peittää juurisyyn.
- **"CI on sama kuin julkaisu."** CI tarkistaa. Julkaisu on erillinen vaihe.

## Aiheeseen liittyvät käsitteet

Jatkuva integraatio liittyy jatkuvaan toimitukseen, tarkistukseen ja
testiväitteeseen.

## Lähteet

- Fowlerin CI-artikkeli kuvaa periaatteen ja käytännöt.
- GitHubin ohje kuvaa tilatarkistukset ja niiden sitomisen revisioon.
