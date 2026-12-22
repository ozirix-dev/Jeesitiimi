---
lang: fi
id: red-test
slug: epaonnistuva-testi
title: "Toista vika Node.js:llä"
goal: "Erota tarkoituksella epäonnistuva väite ympäristövirheestä."
status: published
check:
  prompt: "Mikä todistaa odotetun vian?"
  answer: 1
  options:
    - ["node ei käynnisty","Tämä on ympäristöongelma."]
    - ["last seat saa false eikä true","Nimetty väite havainnollistaa väärää toimintaa."]
    - ["Tiedosto puuttuu","Testiä ei vielä suoritettu."]
---

## Harjoitus

Aja lähtöversio alla olevalla komennolla. Kirjaa epäonnistuneen testin nimi, odotettu arvo ja saatu arvo. Katso PowerShellissä heti **$LASTEXITCODE** tai Bashissa **echo $?**.

Jos tiedostoa ei löydy, tarkista kansio ja pääte. Se ei vielä osoita virhettä sovelluksessa.

```bash
node --test release.test.mjs
```

## Tarkista tulos

Testin last seat pitää epäonnistua ja sold out -testin onnistua. Paluukoodin pitää olla muu kuin nolla. Jos kaikki onnistuu, varmista että ajat alkuperäistä tiedostoa.

<details><summary>Vertaa malliratkaisuun</summary><p>Viimeinen paikka hylätään, koska yksi ei ole pienempi kuin yksi. Säilytä epäonnistuva koe seuraavaa vaihetta varten.</p></details>

[Lue lisää · nodejs.org](https://nodejs.org/api/test.html)
