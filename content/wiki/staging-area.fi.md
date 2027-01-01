---
id: staging-area
lang: fi
title: Valmistelualue
summary: Valmistelualue on se sisältö, joka on valittu seuraavaan Git-tallennukseen. Sen voi aina tarkistaa ennen tallennusta.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - staging area
  - index
  - hakemisto
related:
  - commit
  - diff
sources:
  - title: Git – git-add documentation
    url: https://git-scm.com/docs/git-add
  - title: Git – Git Basics, recording changes
    url: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Valmistelualue on välitila työkansion ja tallennuksen välissä. Se sisältää ne
muutokset, jotka on valittu mukaan seuraavaan tallennukseen.

## Selkokielellä

Valmistelualue on kuin ostoskori. Kaikki kaupassa oleva ei päädy kotiin, vain se
mitä nostat koriin. Kassa vastaa tallennusta.

## Teknisemmin

Git tuntee kolme tilaa:

| Tila | Sisältö |
| --- | --- |
| Työkansio | Tiedostot sellaisina kuin ne ovat levyllä |
| Valmistelualue | Seuraavaan tallennukseen valitut muutokset |
| Historia | Valmiit tallennukset |

Komennot:

- `git add tiedosto` valitsee tiedoston kokonaisuudessaan.
- `git add -p tiedosto` valitsee muutoksen osissa, jolloin samasta tiedostosta
  voi tallentaa vain osan.
- `git restore --staged tiedosto` poistaa valinnan.
- `git diff --cached` näyttää valitun sisällön.

Valmistelualue mahdollistaa sen, että yksi työkokonaisuus voidaan tallentaa
useana loogisena tallennuksena. Se on yksi Gitin hyödyllisimmistä mutta
vähiten ymmärretyistä ominaisuuksista.

## Käytännön esimerkki

```bash
git add -p ohje.md
# Valitse muutoksista vain ne, jotka kuuluvat tähän tallennukseen
git diff --cached
git commit -m "Korjaa vain otsikkotaso"
```

Näin sama tiedosto voi sisältää keskeneräisiä muutoksia, jotka jäävät odottamaan
seuraavaa tallennusta.

## Yleisimmät virhekäsitykset

- **"Valmistelualue on turha välivaihe."** Se mahdollistaa tarkistuksen ennen
  tallennusta.
- **"`git add` tallentaa."** Se vain valitsee.
- **"Valmistelualue ja työkansio ovat sama."** Ne voivat erota, ja juuri se ero
  on hyödyllinen.

## Aiheeseen liittyvät käsitteet

Valmistelualue liittyy tallennukseen ja muutosvertailuun.

## Lähteet

- Gitin `git-add`-dokumentaatio kuvaa valitsemisen ja osavalinnan.
- Git-kirjan luku kuvaa kolme tilaa ja niiden väliset siirtymät.
