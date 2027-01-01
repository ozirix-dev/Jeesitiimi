---
id: deploy
lang: fi
title: Julkaisu
summary: Julkaisu vie valitun version käyttöympäristöön. Se on erillinen toimenpide, joka pitää sitoa tiettyyn revisioon.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - deploy
  - julkaisu
  - käyttöönotto
related:
  - preview
  - rollback
  - artifact
sources:
  - title: GitHub – REST API, deployments
    url: https://docs.github.com/en/rest/deployments/deployments
  - title: Cloudflare Pages – Direct uploads and Git integration
    url: https://developers.cloudflare.com/pages/get-started/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Julkaisu siirtää valitun version käyttöympäristöön, jossa käyttäjät voivat
käyttää sitä. Julkaisu ei ole sama asia kuin tallennus tai push.

## Selkokielellä

Julkaisu on kuin tavaran vienti myymälän hyllylle. Tavara voi olla valmistettu ja
pakattu, mutta vasta hyllyllä se on asiakkaan saatavilla.

## Teknisemmin

Julkaisuun kuuluu:

| Vaihe | Tehtävä |
| --- | --- |
| Koonti | Lähdekoodista tuotetaan koontituotos |
| Siirto | Tuotos siirretään kohdeympäristöön |
| Käyttöönotto | Liikenne ohjataan uuteen versioon |
| Tarkistus | Varmistetaan, että palvelu toimii |

Tärkeä periaate: julkaisun pitää olla jäljitettävissä. Kun tiedetään, mikä revisio
on tuotannossa, voidaan päätellä, mitä siellä on ja mitä puuttuu.

Julkaisu voi epäonnistua osittain. Sivusto voi aueta, mutta taustapalvelu ei
toimi. Siksi julkaisun jälkeen tehdään erillinen tarkistus, ei oletus.

## Käytännön esimerkki

```bash
gh pr merge 19 --squash
# tai Cloudflare Pages julkaisee main-haaran automaattisesti
curl -sI https://jeesitiimi.com | head -1
```

Vastauksen tilakoodi kertoo, että sivusto vastaa. Se ei vielä kerro, että kaikki
toimii, joten tarvitaan lisätarkistuksia.

## Yleisimmät virhekäsitykset

- **"Push on julkaisu."** Push siirtää tallennukset etärepoon.
- **"Julkaisu on valmis, kun komento palauttaa."** Palvelu voi tarvita aikaa ja
  tarkistuksen.
- **"Julkaisun voi tehdä käsin tuotantoon."** Silloin tuotanto ei enää vastaa
  tallennettua revisiota.

## Aiheeseen liittyvät käsitteet

Julkaisu liittyy esikatseluun, palautukseen ja koontituotokseen.

## Lähteet

- GitHubin ohje kuvaa julkaisut ja ympäristöt.
- Cloudflaren ohje kuvaa sivuston julkaisemisen.
