---
id: cd
lang: fi
title: Jatkuva toimitus
summary: Jatkuva toimitus pitää muutokset aina julkaisukelpoisina toistettavalla prosessilla, mutta päästää ihmisen päättämään julkaisusta.
status: published
level: intermediate
topics:
  - automation
synonyms:
  - CD
  - continuous delivery
  - jatkuva julkaisu
related:
  - ci
  - deploy
  - artifact
sources:
  - title: Martin Fowler – Continuous Delivery
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Jatkuva toimitus tarkoittaa, että jokainen hyväksytty muutos on teknisesti
julkaisukelpoinen. Julkaisupäätös voi silti olla ihmisen.

## Selkokielellä

Jatkuva toimitus on kuin valmiiksi pakattu lähetys. Paketti on suljettu,
osoitettu ja tarkistettu. Lähettämisen voi tehdä milloin tahansa, mutta joku
päättää, milloin se lähtee.

## Teknisemmin

Ketju rakentuu vaiheista: kääntö, testit, paketointi, hyväksyntä ja julkaisu.
Jokainen vaihe tuottaa tuloksen, johon seuraava vaihe voi luottaa. Paketti
yksilöidään versiolla tai tiivisteellä, jotta voidaan todistaa, mitä todella
julkaistiin.

Ero jatkuvaan julkaisuun (continuous deployment) on päätöksessä:

| Malli | Kuka päättää julkaisusta |
| --- | --- |
| Jatkuva toimitus | Ihminen tai erillinen hyväksyntä |
| Jatkuva julkaisu | Automaatio, kun portit menevät läpi |

Jatkuva toimitus vaatii, että julkaisu on toistettavissa. Jos julkaisu tehdään
käsin muistin varassa, se ei ole jatkuvaa toimitusta.

## Käytännön esimerkki

```bash
npm ci
npm test
npm run build
# tuloksena artifact, jonka tiiviste kirjataan
sha256sum dist/app.zip
```

Sama komentosarja ajetaan sekä paikallisesti että CI:ssä. Jos tulokset eroavat,
ero on selvitettävä ennen julkaisua.

## Yleisimmät virhekäsitykset

- **"Jatkuva toimitus julkaisee automaattisesti."** Se pitää valmiina. Julkaisu
  on erillinen päätös.
- **"Pelkkä CI riittää."** CI tarkistaa muutoksen. CD huolehtii siitä, että
  tuloksesta syntyy toistettava paketti.
- **"Hätätilanteessa voi ohittaa portit."** Ohitus pitää kirjata ja korjata
  jälkeenpäin, muuten prosessi menettää merkityksensä.

## Aiheeseen liittyvät käsitteet

Jatkuva toimitus liittyy jatkuvaan integraatioon, julkaisuun ja koontituotokseen.

## Lähteet

- Martin Fowlerin määritelmä kuvaa jatkuvan toimituksen periaatteen.
- Fowlerin CI-artikkeli kuvaa integraation ja toistettavuuden taustan.
