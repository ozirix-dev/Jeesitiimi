---
id: base-branch
lang: fi
title: Kohdehaara
summary: Kohdehaara on se haara, johon muutosehdotuksen muutokset on tarkoitus yhdistää.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - base branch
  - kohdehaara
  - kohde
related:
  - head-branch
  - pull-request
  - merge-base
sources:
  - title: GitHub – About branches
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
  - title: GitHub – About pull requests
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Kohdehaara on vastaanottava haara. Muutosehdotus esittää, että lähdehaaran
muutokset yhdistetään siihen.

## Selkokielellä

Jos lähdehaara on ehdotus ja muutosehdotus on tarjous, kohdehaara on se, jolle
tarjous tehdään. Yleensä se on `main`.

## Teknisemmin

Muutosehdotuksella on aina kaksi haaraa:

| Rooli | Merkitys |
| --- | --- |
| Kohdehaara | Vastaanottaa muutokset |
| Lähdehaara | Sisältää ehdotetut muutokset |

Kohdehaara vaikuttaa siihen, mitä vertaillaan. Vertailu tehdään yhteisestä
kannasta kohdehaaran nykyiseen tilaan ja lähdehaaran kärkeen.

Kohdehaaran muutokset voivat muuttaa tilannetta kesken katselmoinnin. Jos kohde
etenee, muutosehdotus voi muuttua ristiriitaiseksi ilman, että lähdehaarassa
muutettiin mitään.

Kohdehaaran valinta on myös käytännön päätös: väärä kohde tarkoittaa, että
muutos menee väärään paikkaan tai ei koskaan yhdisty.

## Käytännön esimerkki

```bash
gh pr create --base main --head korjaus/levyohje --title "..."
```

`--base main` kertoo, että muutokset on tarkoitus yhdistää `main`-haaraan.

## Yleisimmät virhekäsitykset

- **"Kohdehaara on aina main."** Voi olla myös julkaisuhaara tai pitkäikäinen
  kehityshaara.
- **"Kohdehaaran muutokset eivät vaikuta."** Vaikuttavat. Ne voivat synnyttää
  ristiriitoja.
- **"Kohdetta voi vaihtaa huoletta."** Vaihto muuttaa koko vertailun perustaa.

## Aiheeseen liittyvät käsitteet

Kohdehaara liittyy lähdehaaraan, muutosehdotukseen ja yhteiseen kantaan.

## Lähteet

- GitHubin haarojen ohje kuvaa haarat ja niiden roolit.
- GitHubin muutosehdotusten ohje kuvaa kohde- ja lähdehaaran.
