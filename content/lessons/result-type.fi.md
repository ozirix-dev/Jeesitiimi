---
lang: fi
id: result-type
slug: tulostyyppi
title: "Käytä erillisiä tulostyyppejä"
goal: "Käsittele jäljellä oleva määrä vain onnistuneessa haarassa."
status: published
check:
  prompt: "Milloin remaining on käytettävissä?"
  answer: 0
  options:
    - ["Kun kind on ok","Vain tässä vaihtoehdossa kenttä kuuluu sopimukseen."]
    - ["Jokaisessa tuloksessa","Virhe ei ilmoita jäljellä olevia paikkoja."]
    - ["Kun käytetään any-tyyppiä","Silloin tarkistuksen antama suoja menetetään."]
---

## Harjoitus

Lisää alla oleva funktio tiedoston loppuun. Result erottaa tilanteet kind-kentällä. Kokeile lukea remaining ennen ehtoja ja aja pelkkä tyyppitarkistus. Palauta sitten toimiva järjestys.

```typescript
function describe(r: Result): string {
  if (r.kind === "invalid") return "invalid";
  if (r.kind === "full") return "full";
  return "Left: " + r.remaining;
}
```

## Tarkista tulos

Virheellisen rivin kuuluu estää puhdas tarkistus. Aja **tsc --strict --noEmit --target es2022 seats.ts**. Tarkista, että korjaus toimii ilman tyyppipakotusta.

<details><summary>Vertaa malliratkaisuun</summary><p>Kun kaksi muuta haaraa palaavat heti, TypeScript tietää viimeisessä kohdassa tuloksen olevan ok.</p></details>

[Lue lisää · www.typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
