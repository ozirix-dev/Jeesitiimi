---
id: ci
lang: fi
title: Jatkuva integraatio
summary: Jatkuvassa integraatiossa (CI) kehittäjät yhdistävät pieniä muutoksia usein yhteiseen haaraan. Automaattiset tarkistukset kertovat, toimivatko muutokset yhdessä.
status: published
level: beginner
topics:
  - automation
synonyms:
  - CI
  - Kenkuru CI
  - GitHub CI
  - continuous integration
  - jatkuva integrointi
related:
  - cd
  - check
  - assertion
sources:
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
  - title: GitHub – About status checks
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks
  - title: JeesiTiimi – Kenkuru CI, PR #19
    url: https://github.com/ozirix-dev/Jeesitiimi/blob/main/docs/ci/2027-01-01-pr19-kenkuru-ci-verification.md
  - title: JeesiTiimi – Verify
    url: https://github.com/ozirix-dev/Jeesitiimi/blob/main/.github/workflows/verify.yml
reviewedAt: 2027-01-02
---

## Lyhyt määritelmä

CI tulee sanoista *continuous integration* eli jatkuva integraatio. Kehittäjät
yhdistävät pieniä muutoksia usein yhteiseen haaraan. Automaattiset tarkistukset
paljastavat nopeasti, jos muutokset eivät toimi yhdessä.

## Selkokielellä

Kaksi kehittäjää muokkaa samaa sivustoa. Toinen vaihtaa kuvatiedoston nimen,
toinen käyttää vanhaa nimeä uudessa oppaassa. Kummankin muutos voi toimia
erikseen. Kun muutokset yhdistetään, rikkinäisten linkkien tarkistus voi
paljastaa, että oppaan kuva puuttuu.

## CI, Kenkuru CI ja GitHub CI

CI on työtapa. Kenkuru CI ja GitHub CI kertovat tässä oppaassa, missä
automaattiset tarkistukset ajetaan.

- **Kenkuru CI** ajaa valitut tarkistukset omalla työasemalla. Tarkistusprofiili
  määrittää, mitä ajossa tarkistetaan. Kenkuru CI voi lähettää tuloksen
  GitHubiin muutosehdotuksen eli pull requestin yhteyteen.
- **GitHub CI** tarkoittaa tässä GitHub Actionsin työnkulkua, joka ajetaan
  GitHubin tarjoamalla palvelimella. JeesiTiimin työnkulun nimi on
  `Verify` ja sen tarkistus näkyy nimellä `Jeesitiimi verification`.

Molemmat tulokset voivat näkyä samassa muutosehdotuksessa. Tarkistuksen nimi
ja tiedot kertovat, kuka ajoi tarkistuksen ja mitä se kattoi.

## Teknisemmin

| Vaihe | Tehtävä |
| --- | --- |
| Käynnistin | Esimerkiksi uuden commitin lähetys GitHubiin tai uusi pull request |
| Ympäristö | Valitaan käyttöjärjestelmä ja ohjelmistoversiot |
| Asennus | Asennetaan tarvittavat riippuvuudet lukitustiedostosta |
| Tarkistus | Ajetaan valitut testit ja tarvittaessa rakennetaan sivusto |
| Tulos | Kirjataan tarkistusten tulos ja testatun version tunniste |

## Käytännön esimerkki

JeesiTiimin muutosehdotuksessa #19 Kenkuru CI raportoi GitHubiin vihreän
tuloksen. Ajo tarkisti vain Git-repositorion eheyden. Sivuston testit ja
koonti jäivät tämän tarkistuksen ulkopuolelle.

Kun JeesiTiimin oppaan sisältö muuttuu, GitHub Actionsin `Verify`-työnkulku
tarkistaa Markdownin ja suorittaa muun muassa nämä komennot.

```bash
npm ci
npm test
npm run build
```

`npm ci` asentaa lukitustiedostoon kirjatut riippuvuudet. `npm test` ajaa
testit. `npm run build` rakentaa sivuston ja tarkistaa tuotetut sivut.

Kun lisäät muutosehdotukseen uuden commitin, vertaa tarkistuksen
versiotunnistetta (SHA) uusimman commitin tunnisteeseen. Aiempi vihreä
tulos koskee vain aiemmin tarkistettua versiota.

## Yleisimmät virhekäsitykset

- **"Vihreä CI tarkoittaa, että muutos on oikein."** Se tarkoittaa, että
  määritellyt tarkistukset menivät läpi.
- **"CI kannattaa ajaa uudelleen, kunnes se menee läpi."** Satunnainen vihreä
  peittää juurisyyn.
- **"CI on sama kuin julkaisu."** CI tarkistaa. Julkaisu on erillinen vaihe.

## Aiheeseen liittyvät käsitteet

Jatkuva integraatio liittyy jatkuvaan toimitukseen, tarkistukseen ja
testiväitteeseen.

## Lähteet

- Fowlerin CI-artikkeli kuvaa periaatteen ja käytännöt.
- GitHubin ohje kuvaa tilatarkistukset ja niiden sitomisen revisioon.
- PR:n #19 raportti kuvaa Kenkuru CI -ajon. Verify-työnkulku määrittää
  GitHub Actionsin tarkistukset muutoksen tyypin mukaan.
