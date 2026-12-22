---
lang: fi
id: gate-repro
slug: toista-virhe
title: "Toista väärä julkaisupäätös"
goal: "Luet paikallisen julkaisusimulaation tulosta ja tunnistat vaarallisen hyväksynnän."
status: published
check:
  prompt: "Mikä tulos kertoo onnistuneesta estotestistä?"
  answer: 2
  options:
    - ["stale KEEP r7 ERROR","Testi havaitsi virheellisen hyväksynnän."]
    - ["green KEEP r7 OK","Tämä tarkistaa vain onnistuneen tapauksen."]
    - ["stale BLOCK approval OK","Vanha hyväksyntä pysäytti päätöksen odotetusti."]
---

## Harjoitus

Lataa pipeline.mjs omaan tyhjään kansioon. Lue release ja cases ennen ajoa. Jokaisessa tapauksessa ohjelma muuttaa yhtä tai useampaa lähtöarvoa ja vertaa päätöstä odotukseen. Se ei julkaise mitään.

Suorita molemmat komennot erikseen Node.js:llä. Kirjaa tapaukset green ja stale sekä jälkimmäisen komennon poistumiskoodi PowerShellissä.

```powershell
node pipeline.mjs
node pipeline.mjs --test
$LASTEXITCODE
```

## Tarkista tulos

Yksi 12 tapauksesta läpäisee alkutestin. Huomaa, että ERROR kertoo poikkeamasta odotukseen. Oikein estetty julkaisu saa myöhemmin merkinnän OK.

<details><summary>Vertaa malliratkaisuun</summary><p>Molemmat palauttavat aluksi KEEP r7, vaikka stale sisältää version r6 hyväksynnän. Testiajo päättyy koodiin 1. Älä muuta odotuksia vihreän tuloksen saamiseksi.</p></details>

[Lue lisää · nodejs.org](https://nodejs.org/api/test.html)
