---
id: acceptance-criteria
lang: fi
title: Hyväksymisehdot
summary: Hyväksymisehdot ovat havaittavia ehtoja, joiden perusteella päätetään, täyttääkö työ vaatimukset.
status: published
level: intermediate
topics:
  - automation
synonyms:
  - acceptance criteria
  - hyväksymiskriteerit
  - valmistumisehdot
related:
  - check
  - review
  - regression
sources:
  - title: ISO/IEC/IEEE 29119-1 – Software testing concepts
    url: https://www.iso.org/standard/81291.html
  - title: GitHub – About pull requests
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Hyväksymisehdot ovat etukäteen kirjattuja, havaittavia ehtoja, jotka työn pitää
täyttää. Ne tekevät "valmis"-sanasta tarkistettavan.

## Selkokielellä

Hyväksymisehdot ovat kuin tarkistuslista ennen lähtöä. Ilman listaa jokainen
muistaa eri asiat, ja jokin jää aina mukaan ottamatta.

## Teknisemmin

Hyvä ehto on havaittava:

| Huono ehto | Hyvä ehto |
| --- | --- |
| "Toimii hyvin" | "Sivu avautuu 320 px leveydellä ilman vaakavieritystä" |
| "Nopea" | "Koontiaika alle 30 s tällä aineistolla" |
| "Virheetön" | "Kaikki 19 testiä menevät läpi revisiolla X" |

Ehdot kannattaa sitoa revisioon ja ympäristöön. Muuten sama ehto voidaan tulkita
eri tavalla eri hetkenä.

Hyväksymisehdot eivät ole sama asia kuin testit. Ehto kertoo, mitä pitää osoittaa.
Testi on yksi tapa osoittaa se.

## Käytännön esimerkki

Ennen julkaisua:

- [ ] Kaikki vanhat osoitteet toimivat, myös ankkurit.
- [ ] Jokaisella käsitteellä on FI- ja EN-versio.
- [ ] Luonnokset eivät näy julkisessa koosteessa.
- [ ] Sitemap sisältää kaikki indeksoitavat sivut.
- [ ] Sivu toimii ilman JavaScriptiä.

Lista on tarkistettavissa. Jokainen kohta voidaan osoittaa todeksi tai vääräksi.

## Yleisimmät virhekäsitykset

- **"Hyväksymisehdot ovat byrokratiaa."** Ne estävät väärinkäsitykset siitä,
  milloin työ on valmis.
- **"Ehto on sama kuin pyyntö."** Pyyntö kertoo tavoitteen. Ehto kertoo, miten
  tavoite todetaan.
- **"Ehtoja voi muuttaa kesken työn."** Voi, mutta muutos pitää kirjata ja
  tarkistaa uudelleen.

## Aiheeseen liittyvät käsitteet

Hyväksymisehdot liittyvät tarkistukseen, katselmointiin ja toiminnan
rikkoutumiseen.

## Lähteet

- ISO/IEC/IEEE 29119-1 määrittelee testauksen peruskäsitteet.
- GitHubin ohje kuvaa muutosehdotuksen ja sen ehtojen kirjaamisen.
