---
id: review
lang: fi
title: Katselmointi
summary: Katselmointi vertaa muutosta sovittuihin ehtoihin ja antaa perustellun palautteen ennen päätöstä.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - review
  - katselmointi
  - vertaisarviointi
related:
  - pull-request
  - acceptance-criteria
  - check
sources:
  - title: GitHub – About pull request reviews
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews
  - title: Google – Code Review Developer Guide
    url: https://google.github.io/eng-practices/review/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Katselmointi on muutoksen arviointi ennen sen hyväksymistä. Arvioija vertaa
muutosta ehtoihin ja kertoo, mitä pitää korjata ja miksi.

## Selkokielellä

Katselmointi on kuin toinen silmäpari ennen lähtöä. Se ei ole epäluottamus, vaan
tapa huomata se, minkä tekijä itse sokeutuu näkemään.

## Teknisemmin

Katselmoinnin kohteet:

| Kohde | Kysymys |
| --- | --- |
| Tarkoitus | Vastaako muutos sitä, mitä kuvattiin? |
| Rajaus | Onko mukaan tullut asioita, jotka eivät kuulu tähän? |
| Oikeellisuus | Toimiiko ratkaisu myös reunatapauksissa? |
| Turvallisuus | Käsitelläänkö syöte ja käyttöoikeudet oikein? |
| Testit | Osoittavatko testit väitteensä? |
| Ylläpidettävyys | Ymmärtääkö seuraava lukija ratkaisun? |

Hyvä palaute on täsmällinen ja perusteltu. "Tämä on huono" ei auta. "Tämä
ohittaa tyhjän arvon tarkistuksen, jolloin haku kaatuu" auttaa.

Katselmointi ei ole sama asia kuin automaattinen tarkistus. Ihminen huomaa
tarkoituksen ja rajauksen ongelmat, joita testit eivät näe.

## Käytännön esimerkki

```bash
gh pr diff 19
gh pr review 19 --comment --body "Rajaus: muutos koskettaa myös hakua. Onko se tarkoituksellista?"
```

Kommentti kohdistuu tiettyyn kysymykseen, ei yleiseen mielipiteeseen.

## Yleisimmät virhekäsitykset

- **"Katselmointi on hyväksyntä."** Se on arvio. Hyväksyntä on erillinen päätös.
- **"Katselmoija korjaa virheet."** Katselmoija osoittaa ne. Vastuu säilyy tekijällä.
- **"Vihreä CI korvaa katselmoinnin."** CI ei arvioi tarkoitusta eikä rajauksia.

## Aiheeseen liittyvät käsitteet

Katselmointi liittyy muutosehdotukseen, hyväksymisehtoihin ja tarkistukseen.

## Lähteet

- GitHubin katselmointiohje kuvaa katselmoinnin ja päätöksen.
- Googlen katselmointiopas kuvaa palautteen antamisen periaatteet.
