---
id: type-narrowing
lang: fi
title: Tyypin kaventaminen
summary: Tyypin kaventaminen tarkoittaa, että ehto rajaa mahdollisten tyyppien joukkoa niin, että kääntäjä tietää tarkemman tyypin.
status: published
level: advanced
topics:
  - programming
synonyms:
  - type narrowing
  - tyypin rajaus
  - tyyppikavennus
related:
  - boundary-value
  - validation
sources:
  - title: TypeScript – Narrowing
    url: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
  - title: TypeScript – Everyday Types
    url: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tyypin kaventaminen tarkoittaa, että ohjelman ehto rajaa muuttujan mahdollista
tyyppiä. Kaventamisen jälkeen kääntäjä sallii vain kyseiselle tyypille sopivat
toiminnot.

## Selkokielellä

Jos laatikossa voi olla kirja tai pullo, et voi kaataa siitä vettä ennen kuin
tiedät, että se on pullo. Kaventaminen on se tarkistus, joka kertoo, kumpi on
kyseessä.

## Teknisemmin

Yleisimmät kaventavat rakenteet:

| Rakenne | Kaventaa |
| --- | --- |
| `typeof x === "string"` | Alkutyyppi |
| `x === null` | Tyhjä arvo pois |
| `"name" in x` | Ominaisuuden olemassaolo |
| `Array.isArray(x)` | Taulukko |
| Käyttäjän määrittelemä `is`-tyyppi | Oma ehto |
| Keskeneräisyyden tarkistus | Kaikki tapaukset käsitelty |

Kaventaminen ei ole sama asia kuin ajon­aikainen tarkistus. Kääntäjä poistaa
tyypit, joten kaventaminen pitää perustua oikeaan ehtoon. Jos ehto on väärä,
kääntäjä luottaa siihen silti.

Erottelutyyppi (discriminated union) on vahva kuvio: jokaisella vaihtoehdolla on
oma kirjaimellinen kenttä, jonka perusteella tyyppi kavennetaan.

## Käytännön esimerkki

```ts
type Result =
  | { kind: "ok"; value: number }
  | { kind: "error"; message: string };

function show(result: Result) {
  if (result.kind === "ok") return result.value.toFixed(2);
  return result.message;
}
```

`kind`-kentän vertailu kaventaa tyypin, joten `value` ja `message` ovat
käytettävissä vain oikeassa haarassa.

## Yleisimmät virhekäsitykset

- **"Kaventaminen on valinnaista."** Ilman sitä kääntäjä estää tyyppiturvallisen
  käsittelyn.
- **"Kaventaminen korvaa validoinnin."** Ei korvaa. Ulkoinen syöte pitää
  validoida ajon aikana.
- **"Kaikki ehdot kaventavat."** Vain kääntäjän tunnistamat rakenteet.

## Aiheeseen liittyvät käsitteet

Tyypin kaventaminen liittyy raja-arvoon ja kelpoisuuden tarkistukseen.

## Lähteet

- TypeScriptin kaventamisen ohje kuvaa rakenteet ja esimerkit.
- TypeScriptin tyyppien perusohje kuvaa unionit ja kirjaimelliset tyypit.
