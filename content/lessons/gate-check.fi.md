---
lang: fi
id: gate-check
slug: testitulokset
title: "Vaadi molemmat testitulokset"
goal: "Estät etenemisen, jos yksikin vaadittu tieto puuttuu tai on väärää tyyppiä."
status: published
check:
  prompt: "Miksi pelkkä totuusarvoksi muuntaminen ei riitä?"
  answer: 1
  options:
    - ["true ja \"true\" ovat aina samat.","Tiukka vertailu erottaa arvotyypit."]
    - ["Merkkijono \"false\" tulkitaan todeksi.","JavaScriptissä epätyhjä merkkijono on totuudellinen."]
    - ["Puuttuva tulos merkitsee onnistumista.","Puuttuvasta tuloksesta ei voi päätellä testin läpäisyä."]
---

## Harjoitus

Korvaa ensimmäinen TODO funktiossa decide. Hyväksy yksikkö- ja integraatiotesti vain, kun kumpikin kenttä on täsmälleen totuusarvo true. Palauta muulloin `BLOCK tests`. Käytä valinnaista ketjutusta myös silloin, kun koko checks-olio puuttuu.

Aja testit ja hahmottele neljäs kielteinen syöte, joka käsittelee koko olion puuttumista.

```powershell
node pipeline.mjs --test
```

## Tarkista tulos

Alkuperäisistä tapauksista green, unit, missing ja string läpäisevät. Vanha hyväksyntä aiheuttaa edelleen virheen.

<details><summary>Vertaa malliratkaisuun</summary><p>Testaa x.checks?.unit !== true ja x.checks?.integration !== true. Jos jompikumpi ehto täyttyy, palauta esto heti. Sama suojaa syötteeltä, jossa checks on null.</p></details>

[Lue lisää · nodejs.org](https://nodejs.org/api/test.html)
