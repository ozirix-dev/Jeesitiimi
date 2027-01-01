---
id: assertion
lang: fi
title: Testiväite
summary: Testiväite on tarkistus, joka epäonnistuu, kun toteuma rikkoo odotuksen. Se tekee testistä automaattisesti arvioitavan.
status: published
level: beginner
topics:
  - automation
synonyms:
  - assertion
  - väite
  - odotus
related:
  - check
  - regression
  - exit-code
sources:
  - title: Node.js – assert module
    url: https://nodejs.org/api/assert.html
  - title: Python – unittest assertions
    url: https://docs.python.org/3/library/unittest.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Testiväite on lause, joka ilmoittaa odotuksen. Jos toteuma ei vastaa odotusta,
testi epäonnistuu ja kertoo missä.

## Selkokielellä

Testiväite on kuin mittanauha. Se ei kerro, onko lauta hyvä, mutta se kertoo,
onko lauta täsmälleen sen mittainen kuin pitää.

## Teknisemmin

```ts
assert.equal(pages.length, 402);
assert.match(title, /Jeesitiimi/);
assert.deepEqual(items, expected);
```

Väitteen pitää olla täsmällinen. `assert.ok(result)` kertoo vain, että arvo on
totuudenmukainen. Se ei kerro, mikä arvo oli väärin.

Hyvä testi:

1. Järjestää lähtötilan.
2. Suorittaa toiminnon.
3. Tarkistaa tuloksen väitteellä.

Väitteen viesti kannattaa kirjoittaa niin, että epäonnistuminen kertoo syyn ilman
testikoodin lukemista.

## Käytännön esimerkki

```ts
import assert from "node:assert/strict";

const pages = catalog(siteContent);
assert.equal(
  pages.filter((p) => p.type === "wiki-concept").length,
  122,
  "Every published wiki concept must produce exactly one page",
);
```

Kun määrä muuttuu odottamatta, testi pysäyttää julkaisun ja viesti kertoo miksi.

## Yleisimmät virhekäsitykset

- **"Testi on valmis, kun se ajautuu läpi."** Testi, joka ei voi epäonnistua, ei
  tarkista mitään.
- **"Väite on sama kuin tulostus."** Tulostus ei pysäytä ketjua. Väite pysäyttää.
- **"Epäonnistumisen viesti on turha."** Se on ainoa asia, jonka näet seuraavana
  päivänä.

## Aiheeseen liittyvät käsitteet

Testiväite liittyy tarkistukseen, toiminnan rikkoutumiseen ja paluukoodiin.

## Lähteet

- Node.js:n `assert`-moduulin ohje kuvaa väitteet ja niiden viestit.
- Pythonin `unittest`-ohje kuvaa väitemenetelmät.
