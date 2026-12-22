---
lang: fi
id: workspace
slug: tyokansio
title: "Varmista aineisto kahdessa ympäristössä"
goal: "Tunnista lähdetiedosto ennen käsittelyä ja pidä alkuperäinen muuttumattomana."
status: published
check:
  prompt: "Miksi käytät erillistä harjoituskansiota?"
  answer: 0
  options:
    - ["Tulokset eivät sekoitu muuhun aineistoon","Kansio ja tiedostonimi voidaan tarkistaa ennen ajoa."]
    - ["Se tekee tiedostosta automaattisesti varmuuskopion","Samalla levyllä oleva kansio ei yksin suojaa tiedostoa."]
    - ["Se muuttaa CSV:n tietokannaksi","Tiedostomuoto ei vaihdu sijainnin mukana."]
---

## Harjoitus

Tallenna **trips.csv** omaan tyhjään kansioonsa. Avaa sen kopio myös Linuxin harjoituskansiossa. Suorita ensin PowerShell-lohko ja sitten Bash-lohko oikeassa ympäristössä.

Tässä rajatussa aineistossa on otsikko ja kuusi riviä. Kentissä ei ole lainausmerkkejä, rivinvaihtoja eikä pilkkuja. Älä käytä samoja oletuksia tuntemattomaan CSV-tiedostoon.

```powershell
Get-Location
Get-Content ./trips.csv
```

```bash
pwd
cat ./trips.csv
```

## Tarkista tulos

Varmista, että molemmissa ensimmäinen tietorivi on R1 ja viimeinen R6. Jos tulos poikkeaa, pysähdy ja tarkista kansio sekä tiedoston kopio.

<details><summary>Vertaa malliratkaisuun</summary><p>Vertaa otsikkoriviä, rivijärjestystä ja arvoja. Samanlainen tiedostonimi ei vielä takaa samaa sisältöä.</p></details>
