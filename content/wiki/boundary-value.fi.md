---
id: boundary-value
lang: fi
title: Raja-arvo
summary: Raja-arvo on arvo, jonka kohdalla toiminta vaihtuu. Testauksessa juuri rajan molemmat puolet paljastavat usein virheet.
status: published
level: intermediate
topics:
  - programming
synonyms:
  - boundary value
  - raja-arvo
  - reunatapaus
related:
  - validation
  - regression
  - assertion
sources:
  - title: ISTQB – Glossary, boundary value analysis
    url: https://glossary.istqb.org/en_US/term/boundary-value-analysis
  - title: MDN – Number.MAX_SAFE_INTEGER
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Raja-arvo on arvo, jonka kohdalla ohjelman toiminta muuttuu. Sen alapuolella
tapahtuu toinen asia ja sen yläpuolella toinen.

## Selkokielellä

Jos hissiin mahtuu kahdeksan henkeä, raja-arvo on kahdeksan. Testaamalla
seitsemän, kahdeksan ja yhdeksän henkeä löydetään yleensä se virhe, jota pelkkä
kolmen hengen testi ei paljasta.

## Teknisemmin

Tavallisia rajoja:

| Raja | Esimerkki |
| --- | --- |
| Pienin sallittu | 1 paikka |
| Suurin sallittu | 8 paikkaa |
| Tyhjä | 0 merkkiä |
| Ensimmäinen ja viimeinen | Taulukon indeksit 0 ja n-1 |
| Tarkkuusraja | Liukuluvun tarkkuus |
| Aikaraja | Keskiyön ylitys, aikavyöhyke |

Raja-arvojen testaus on tehokasta, koska virheet keskittyvät juuri niihin kohtiin,
joissa ehto vaihtuu. `<=` ja `<` sekoittuvat helposti.

Tietotyyppien rajat ovat erityisen vaarallisia. Kokonaisluvun ylivuoto tai
liukuluvun pyöristys voi muuttaa tuloksen hiljaisesti.

## Käytännön esimerkki

```ts
function seats(count: number) {
  if (count < 1 || count > 8) throw Error("1–8");
  return count;
}
```

Testattavat arvot: `0`, `1`, `8`, `9` ja lisäksi epätyypillinen arvo kuten `2.5`.

## Yleisimmät virhekäsitykset

- **"Keskimmäisen arvon testaaminen riittää."** Juuri rajat rikkoutuvat.
- **"Raja on aina selvä."** Usein raja on määriteltävä erikseen, esimerkiksi
  lasketaanko molemmat päät mukaan.
- **"Desimaalit eivät ole raja-arvoja."** Ne voivat olla, jos ohjelma olettaa
  kokonaislukuja.

## Aiheeseen liittyvät käsitteet

Raja-arvo liittyy kelpoisuuden tarkistukseen, toiminnan rikkoutumiseen ja
testiväitteeseen.

## Lähteet

- NIST:n sanasto määrittelee raja-arvotestauksen käsitteen.
- MDN:n sivu kuvaa JavaScriptin turvallisen kokonaislukualueen rajan.
