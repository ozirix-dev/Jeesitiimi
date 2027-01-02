---
id: merge-base
lang: fi
title: Yhteinen kanta
summary: Yhteinen kanta on Gitin valitsema paras yhteinen esivanhempi. Sitä käytetään haarojen muutosten vertailuun.
status: published
level: intermediate
topics:
  - git-github
synonyms:
  - merge base
  - yhteinen esivanhempi
  - haarojen kanta
related:
  - merge-conflict
  - commit
sources:
  - title: Git – git-merge-base documentation
    url: https://git-scm.com/docs/git-merge-base
  - title: Git – git-merge documentation
    url: https://git-scm.com/docs/git-merge
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Yhteinen kanta on kummankin haaran historiasta löytyvä tallennus, jonka
jälkeläisistä yksikään ei kuulu molempien historiaan. Git vertaa haarojen
muutoksia tähän tallennukseen.

## Selkokielellä

Kuvittele, että kaksi ihmistä saa saman paperin. Molemmat tekevät siihen omat
merkintänsä. Kun paperit yhdistetään, pitää tietää, millainen alkuperäinen
paperi oli. Muuten ei voi päätellä, kumpi muutti mitä. Yhteinen kanta on se
alkuperäinen paperi.

## Teknisemmin

`git merge-base main feature` tulostaa yhden parhaan yhteisen esivanhemman.
Jos niitä on useita, `git merge-base --all main feature` näyttää ne kaikki.
Kun kanta on yksikäsitteinen, Git vertaa kolmea versiota:

| Versio | Rooli |
| --- | --- |
| Yhteinen kanta | Mitä tiedostossa oli ennen muutoksia |
| `HEAD` | Mitä kohdehaarassa on nyt |
| Toinen haara | Mitä omassa haarassa on nyt |

Jos kanta puuttuu tai on väärä, Git ei voi päätellä, kumpi puoli muutti kohdan.
Siksi epäselvä historiikka tuottaa enemmän ristiriitoja kuin siisti historia.

Yhteistä kantaa tarvitaan myös silloin, kun arvioidaan, kuinka kaukana haarat
ovat toisistaan. Suuri ero kasvattaa ristiriitojen riskiä.

## Käytännön esimerkki

```bash
git merge-base main feature/laskuri
# 4f2a9c1...

git log --oneline main..feature/laskuri
# Näyttää vain ne tallennukset, jotka feature toi mainiin nähden
```

Jos haara on jo kaukana, kannattaa harkita yhteisen kannan päivittämistä
esimerkiksi yhdistämällä `main` omaan haaraan ennen suurta muutosta.

## Yleisimmät virhekäsitykset

- **"Yhteinen kanta on viimeisin tallennus."** Haarojen kärjet voivat olla eri
  tallennuksia. Myöhempi yhdistäminen voi siirtää kantaa alkuperäisestä haarautumiskohdasta.
- **"Yhteinen kanta on aina main."** Se on tallennus, ei haaran nimi. Haaran
  nimi voi osoittaa myöhempään tallennukseen.
- **"Useampi yhteinen kanta on ongelma."** Git voi käsitellä useita, mutta
  tavallisessa työssä yksi riittää.

## Aiheeseen liittyvät käsitteet

Yhteinen kanta liittyy suoraan ristiriitaan ja Git-tallennukseen.

## Lähteet

- Gitin `git-merge-base`-dokumentaatio määrittelee komennon.
- Gitin `git-merge`-dokumentaatio kuvaa kolmisuuntaisen yhdistämisen.
