---
id: branch
lang: fi
title: Haara
summary: Haara on erillinen kehityslinja. Sen avulla muutoksen voi valmistella ja tarkistaa ennen yhdistämistä päähaaraan.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - branch
  - haara
  - kehityshaara
related:
  - commit
  - pull-request
  - head-branch
sources:
  - title: Git – git-branch documentation
    url: https://git-scm.com/docs/git-branch
  - title: Git – Branches in a Nutshell
    url: https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Haara on nimetty osoitin tallennusten ketjuun. Se mahdollistaa usean rinnakkaisen
työlinjan samassa repossa.

## Selkokielellä

Haara on kuin työpöytä, jolla voit tehdä kokeilun. Pääpöytä pysyy siistinä, ja
kokeilun voi joko siirtää pääpöydälle tai heittää pois.

## Teknisemmin

Tärkeä yksityiskohta: haara on vain osoitin. Se ei kopioi tiedostoja. Siksi
haaran luominen on nopeaa ja halpaa.

```bash
git switch -c korjaus/levyohje
git switch main
```

Kun vaihdat haaraa, työkansion tiedostot vaihtuvat. Jos työkansiossa on
tallentamattomia muutoksia, ne voivat estää vaihdon tai siirtyä mukana.

Haaran elinkaari:

| Vaihe | Tehtävä |
| --- | --- |
| Luonti | `git switch -c` |
| Työ | Tallennukset haaraan |
| Julkaisu | `git push -u origin` |
| Yhdistäminen | Muutosehdotus ja merge |
| Poisto | `git branch -d` |

Päähaaran nimi on nykyään yleensä `main`, aiemmin `master`. Nimi on sopimus, ei
tekninen pakko.

## Käytännön esimerkki

```bash
git switch -c korjaus/levyohje
# muokkaa ohje.md
git add ohje.md
git commit -m "Täsmennä levyn tarkistusjärjestys"
git push -u origin korjaus/levyohje
```

Haara on nyt sekä paikallinen että etärepossa, ja siitä voi avata
muutosehdotuksen.

## Yleisimmät virhekäsitykset

- **"Haara kopioi koko repon."** Se on osoitin, ei kopio.
- **"Haara on varmuuskopio."** Se on erillinen työlinja samassa repossa.
- **"Haara pitää poistaa heti."** Yhdistämisen jälkeen se voidaan poistaa, mutta
  nimi kannattaa säilyttää hetken, jos palautus tarvitaan.

## Aiheeseen liittyvät käsitteet

Haara liittyy tallennukseen, muutosehdotukseen ja lähdehaaraan.

## Lähteet

- Gitin `git-branch`-dokumentaatio kuvaa haarojen hallinnan.
- Git-kirjan luku kuvaa haarat ja niiden keveyden.
