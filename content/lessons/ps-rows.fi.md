---
lang: fi
id: ps-rows
slug: powershell
title: "Suodata paikat PowerShellillä"
goal: "Valitse B-portin lähdöt ja laske vain hyväksytyt paikkamäärät."
status: published
check:
  prompt: "Miksi muunnos tehdään lopuksi?"
  answer: 1
  options:
    - ["Muunnos korjaa puuttuvan arvon","Puuttuvan tiedon merkitystä ei tunneta."]
    - ["Virhemerkki ei päädy laskuun","Ensin päätetään, onko teksti sopiva lukuarvo."]
    - ["Suodatus on tarpeeton","Kaikki rivit eivät kuulu portille B."]
---

## Harjoitus

Tässä raportissa kelpaa yksi numero 1–9. Nolla ja kysymysmerkki vaativat selvityksen. Lue rivit objekteiksi. Suodata ensin portti, sitten paikkamäärä. Muunna arvo kokonaisluvuksi vasta hyväksynnän jälkeen.

```powershell
$rows = Import-Csv ./trips.csv
$ok = @($rows | Where-Object { $_.gate -ceq 'B' -and $_.seats -match '^[1-9]$' })
$ok.id
($ok | ForEach-Object { [int]$_.seats } | Measure-Object -Sum).Sum
```

## Tarkista tulos

Odotetut tunnisteet ovat R2 ja R5. Summa on 5. Jos et saa yhtään tulosta, tarkista sarakkeiden nimet ja erotin komennolla **$rows[0]**.

<details><summary>Vertaa malliratkaisuun</summary><p>Import-Csv käyttää otsikkoriviä ominaisuuksien niminä. Vastaanotat aluksi tekstiä. Numeroiksi muunnetut arvot 3 ja 2 voidaan laskea yhteen.</p></details>

[Lue lisää · learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/import-csv)
