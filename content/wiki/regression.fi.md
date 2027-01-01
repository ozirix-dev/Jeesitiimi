---
id: regression
lang: fi
title: Toiminnan rikkoutuminen
summary: Toiminnan rikkoutuminen tarkoittaa, että aiemmin toiminut ominaisuus lakkaa toimimasta muutoksen seurauksena.
status: published
level: beginner
topics:
  - automation
synonyms:
  - regression
  - regressio
  - takaisku
related:
  - check
  - assertion
  - baseline
sources:
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
  - title: ISTQB – Glossary, regression testing
    url: https://glossary.istqb.org/en_US/term/regression-testing
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Toiminnan rikkoutuminen on tilanne, jossa aiemmin toiminut asia ei enää toimi
muutoksen jälkeen. Muutos oli tarkoitettu parannukseksi, mutta se rikkoi jotain
muuta.

## Selkokielellä

Korjaat keittiön hanan ja samalla suljet veden kylpyhuoneesta. Hana toimii, mutta
jokin muu meni rikki. Siksi pitää tarkistaa muutakin kuin korjattu kohta.

## Teknisemmin

Rikkoutuminen syntyy, kun muutos koskettaa jaettua koodia, sopimusta tai
oletusarvoa. Tyypillisiä paikkoja:

| Paikka | Esimerkki |
| --- | --- |
| Jaettu funktio | Toinen kutsuja odotti eri paluuarvoa |
| Rajapinnan sopimus | Kentän nimi tai tyyppi muuttui |
| Oletusarvo | Tyhjä arvo tulkitaan nyt toisin |
| Järjestys | Asiat käsitellään eri järjestyksessä |
| Riippuvuus | Kirjaston uusi versio käyttäytyy eri tavalla |

Regressiotesti on testi, joka on olemassa juuri siksi, että aiemmin korjattu
virhe ei palaa. Hyvä regressiotesti on täsmällinen: se epäonnistuu vain, kun
kyseinen asia rikkoutuu.

## Käytännön esimerkki

```ts
// Aiemmin korjattu: tyhjä hakutulos ei saa kaataa sivua
assert.doesNotThrow(() => search(index, "zzz-ei-osumia"));
```

Kun joku myöhemmin muuttaa hakua, tämä testi huomaa, jos tyhjä tulos palaa
käsittelemättömäksi.

## Yleisimmät virhekäsitykset

- **"Jos testit menevät läpi, mitään ei rikkoutunut."** Vain testatut asiat ovat
  katettuja.
- **"Regressio tarkoittaa huonoa koodia."** Se tarkoittaa odottamatonta
  riippuvuutta, jota ei ollut kirjattu.
- **"Regressiotestit voi poistaa, kun ne ovat vanhoja."** Ne ovat olemassa siksi,
  että virhe on jo kerran tapahtunut.

## Aiheeseen liittyvät käsitteet

Toiminnan rikkoutuminen liittyy tarkistukseen, testiväitteeseen ja
vertailuversioon.

## Lähteet

- Fowlerin CI-artikkeli kuvaa palautteen ja testien roolin.
- ISTQB:n sanasto määrittelee regressiotestauksen.
