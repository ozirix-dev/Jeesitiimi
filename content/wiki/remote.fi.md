---
id: remote
lang: fi
title: Etärepo
summary: Etärepo on verkossa tai toisella koneella sijaitseva Git-repo, johon paikalliset tallennukset lähetetään ja josta ne haetaan.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - remote
  - etärepo
  - origin
related:
  - push
  - repository
  - branch
sources:
  - title: Git – git-remote documentation
    url: https://git-scm.com/docs/git-remote
  - title: GitHub – About remote repositories
    url: https://docs.github.com/en/get-started/git-basics/about-remote-repositories
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Etärepo on Git-repo, joka sijaitsee toisaalla: GitHubissa, toisella palvelimella
tai toisella koneella. Paikallinen repo lähettää ja hakee muutokset siihen.

## Selkokielellä

Etärepo on kuin yhteinen arkisto. Oma kone on työpöytä ja etärepo on paikka,
johon valmiit työt viedään ja josta muiden työt haetaan.

## Teknisemmin

Tavalliset komennot:

| Komento | Tehtävä |
| --- | --- |
| `git remote -v` | Näyttää etärepojen osoitteet |
| `git fetch` | Hakee muutokset, ei yhdistä |
| `git pull` | Hakee ja yhdistää |
| `git push` | Lähettää omat tallennukset |

Nimi `origin` on sovittu oletus ensimmäiselle etärepolle. Nimi ei ole taikuutta:
sen voi vaihtaa, ja etärepoja voi olla useita.

Etärepo ei ole varmuuskopio automaattisesti. Jos kaikki paikalliset tallennukset
ovat vain etärepossa, ja etärepo poistetaan, työ on menetetty. Toisaalta
etärepossa oleva työ ei ole varmuuskopio ennen kuin sen palautus on testattu.

## Käytännön esimerkki

```bash
git remote -v
git fetch origin
git status
```

`git fetch` ei muuta omia tiedostoja. Se päivittää tiedon siitä, mitä etärepossa
on. Vasta `git merge` tai `git pull` yhdistää muutokset.

## Yleisimmät virhekäsitykset

- **"Push on varmuuskopio."** Se on kopio palvelussa, ei palautustesti.
- **"Fetch ja pull ovat sama."** Fetch hakee, pull yhdistää.
- **"Etärepo on aina GitHub."** Voi olla mikä tahansa Git-palvelin.

## Aiheeseen liittyvät käsitteet

Etärepo liittyy lähetykseen, repoon ja haaraan.

## Lähteet

- Gitin `git-remote`-dokumentaatio kuvaa etärepojen hallinnan.
- GitHubin ohje kuvaa etärepojen merkityksen.
