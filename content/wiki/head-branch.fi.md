---
id: head-branch
lang: fi
title: Lähdehaara
summary: Lähdehaara on haara, joka sisältää muutosehdotuksen ehdottamat muutokset.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - head branch
  - lähdehaara
  - source branch
related:
  - base-branch
  - pull-request
  - branch
sources:
  - title: GitHub – About branches
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
  - title: Git – git-branch documentation
    url: https://git-scm.com/docs/git-branch
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Lähdehaara sisältää ne muutokset, joita muutosehdotus esittää yhdistettäväksi.
Se on työhaara, ei vastaanottaja.

## Selkokielellä

Lähdehaara on se kansio, jossa työ tehtiin. Kohdehaara on se kansio, johon työ
halutaan siirtää.

## Teknisemmin

Lähdehaara voi sijaita:

| Sijainti | Merkitys |
| --- | --- |
| Sama repo | Haara samassa repossa |
| Haarukka (fork) | Haara toisen käyttäjän kopiossa |
| Yksityinen haara | Vain tietyille käyttäjille näkyvä |

Lähdehaaran nimi ei ole pysyvä. Jos haara poistetaan yhdistämisen jälkeen,
muutosehdotus säilyttää tallennetun revisiotiedon mutta ei enää voi päivittyä.

Lähdehaaran pitäisi olla rajattu yhteen tarkoitukseen. Jos samassa haarassa on
kolme eri asiaa, katselmointi vaikeutuu ja palautus muuttuu hankalaksi.

## Käytännön esimerkki

```bash
git switch -c korjaus/levyohje
# muutokset ja tallennukset
git push -u origin korjaus/levyohje
```

`korjaus/levyohje` on lähdehaara. Se kuvaa tarkoitusta, ei henkilöä.

## Yleisimmät virhekäsitykset

- **"Lähdehaara on kopio kohteesta."** Se on erillinen kehityslinja.
- **"Haaran voi poistaa kesken katselmoinnin."** Yhdistäminen estyy tai
  muutosehdotus sulkeutuu.
- **"Haaran nimi on tekninen yksityiskohta."** Nimi kertoo tarkoituksen ja auttaa
  muita löytämään työn.

## Aiheeseen liittyvät käsitteet

Lähdehaara liittyy kohdehaaraan, muutosehdotukseen ja haaraan.

## Lähteet

- GitHubin haarojen ohje kuvaa haarat ja niiden käytön.
- Gitin `git-branch`-dokumentaatio kuvaa haarojen hallinnan.
