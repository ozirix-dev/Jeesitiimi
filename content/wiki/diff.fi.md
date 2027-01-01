---
id: diff
lang: fi
title: Muutosvertailu
summary: Muutosvertailu näyttää kahden version eron rivi riviltä. Miinus merkitsee poistettua ja plus lisättyä riviä.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - diff
  - muutosvertailu
  - ero
related:
  - commit
  - staging-area
sources:
  - title: Git – git-diff documentation
    url: https://git-scm.com/docs/git-diff
  - title: Git – gitdiffcore documentation
    url: https://git-scm.com/docs/gitdiffcore
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Muutosvertailu näyttää, mikä kahden version välillä muuttui. Git esittää eron
rivi riviltä ja merkitsee poistetut ja lisätyt rivit.

## Selkokielellä

Muutosvertailu on kuin kahden paperin läpinäkyvä päällekkäisyys. Näet heti, mikä
rivi poistui, mikä tuli tilalle ja mikä pysyi samana.

## Teknisemmin

Vertailun muodot:

| Komento | Vertaa |
| --- | --- |
| `git diff` | Työkansio ja valmistelualue |
| `git diff --cached` | Valmistelualue ja viimeisin tallennus |
| `git diff main...feature` | Yhteisestä kannasta haaran kärkeen |
| `git diff main..feature` | Kahden haaran kärjet suoraan |

Kolmen pisteen muoto on yleensä hyödyllisempi katselmoinnissa: se näyttää vain
sen, mitä haara toi mukanaan, eikä kohdehaaran omia myöhempiä muutoksia.

Merkinnät:

```diff
- Poistettu rivi
+ Lisätty rivi
  Muuttumaton rivi
```

`git diff --check` puolestaan etsii tyhjään tilaan liittyviä ongelmia, kuten
rivin loppuun jääneitä välilyöntejä.

## Käytännön esimerkki

Ennen tallennusta:

```bash
git diff            # mitä olen muuttanut mutta en valinnut
git add ohje.md
git diff --cached   # mitä olen valinnut tallennukseen
```

Näiden kahden komennon ero kertoo, onko mukaan lipsahtanut jotain, mitä ei
ollut tarkoitus tallentaa.

## Yleisimmät virhekäsitykset

- **"Diff kertoo, onko muutos oikein."** Se kertoo vain, mikä muuttui. Oikeellisuus
  pitää arvioida erikseen.
- **"Kaksi ja kolme pistettä tarkoittavat samaa."** Ne vertaavat eri asioita.
- **"Tyhjä diff tarkoittaa, ettei mitään ole tehty."** Se voi tarkoittaa myös,
  että muutokset on jo tallennettu.

## Aiheeseen liittyvät käsitteet

Muutosvertailu liittyy tallennukseen ja valmistelualueeseen.

## Lähteet

- Gitin `git-diff`-dokumentaatio kuvaa vertailun muodot.
- Gitin `gitdiffcore`-dokumentaatio kuvaa, miten erot muodostetaan.
