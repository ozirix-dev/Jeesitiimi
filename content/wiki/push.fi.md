---
id: push
lang: fi
title: Lähetys
summary: Lähetys siirtää paikalliset Git-tallennukset etärepoon. Se ei vielä tarkoita, että sivusto päivittyi.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - push
  - lähetys
  - työntö
related:
  - remote
  - branch
  - deploy
sources:
  - title: Git – git-push documentation
    url: https://git-scm.com/docs/git-push
  - title: GitHub – Pushing commits to a remote repository
    url: https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Lähetys vie paikalliset tallennukset etärepoon. Se on tiedonsiirto, ei julkaisu.

## Selkokielellä

Lähetys on kuin kirjeen vieminen postiin. Kirje on matkalla, mutta vastaanottaja ei
ole vielä lukenut sitä eikä tehnyt sen perusteella mitään.

## Teknisemmin

```bash
git push
git push -u origin korjaus/levyohje
```

`-u` asettaa etärepon ja haaran oletukseksi, jolloin seuraava `git push` riittää.

Lähetys voi epäonnistua:

| Syy | Merkitys |
| --- | --- |
| Ei oikeuksia | Tunnistautuminen tai käyttöoikeus puuttuu |
| Etärepo on edellä | Paikallinen haara on vanhentunut |
| Suojattu haara | Suoraan lähetys on estetty |
| Verkkovirhe | Yhteys katkesi |

Suojatut haarat ovat tarkoituksellisia. Ne pakottavat muutoksen muutosehdotuksen
kautta, jolloin katselmointi ja tarkistukset eivät ohitu.

Lähetys ei käynnistä julkaisua automaattisesti, ellei sellaista ole erikseen
kytketty. Asia pitää tarkistaa erikseen.

## Käytännön esimerkki

```bash
git push -u origin korjaus/levyohje
git status
```

`git status` kertoo, onko paikallinen haara etärepoa edellä vai jäljessä.

## Yleisimmät virhekäsitykset

- **"Push julkaisee sivuston."** Vain jos julkaisu on kytketty siihen.
- **"Push on varmuuskopio."** Se on kopio palvelussa, ei palautustesti.
- **"Push korjaa ristiriidan."** Ei korjaa. Ristiriita pitää ratkaista ensin.

## Aiheeseen liittyvät käsitteet

Lähetys liittyy etärepoon, haaraan ja julkaisuun.

## Lähteet

- Gitin `git-push`-dokumentaatio kuvaa komennon ja sen vaihtoehdot.
- GitHubin ohje kuvaa tallennusten lähettämisen etärepoon.
