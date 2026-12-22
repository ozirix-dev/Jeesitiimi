---
lang: fi
id: green-test
slug: korjaus
title: "Korjaa ehto ja lisää rajatestit"
goal: "Varmista että viimeisen paikan korjaus ei hyväksy virheellisiä määriä."
status: published
check:
  prompt: "Miksi säilytät aiemman testin?"
  answer: 2
  options:
    - ["Se nopeuttaa ajoa automaattisesti","Lisäkoe ei takaa nopeutta."]
    - ["Sillä voi ohittaa uudet rajat","Jokainen raja tarvitsee oman näyttönsä."]
    - ["Se havaitsee saman virheen palaamisen","Uusien ehtojen lisääminen ei saa kadottaa vanhaa vaatimusta."]
---

## Harjoitus

Korvaa canJoin-funktio alla olevalla versiolla. Lisää uudet testit samaan tiedostoon alkuperäisten rinnalle. Aja uudelleen **node --test release.test.mjs**.

Muuta hetkeksi viimeinen vertailu tiukaksi. Tarkista että alkuperäinen testi havaitsee virheen ja palauta toimiva ehto.

```javascript
function canJoin(open, requested) {
  return Number.isInteger(open) && open >= 0 &&
    Number.isInteger(requested) && requested > 0 && requested <= open;
}
test("zero", () => assert.equal(canJoin(3, 0), false));
test("fraction", () => assert.equal(canJoin(3, 1.5), false));
```

## Tarkista tulos

Lopputilassa neljä testiä onnistuu ja paluukoodi on 0. Lisää omana työnä tapaus, jossa lukua muistuttava teksti hylätään.

<details><summary>Vertaa malliratkaisuun</summary><p>Kokonaislukutarkistukset estävät merkkijonon ja desimaalit. Positiivisuus estää nollapyynnön. Vertailu sallii viimeisen paikan.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger)
