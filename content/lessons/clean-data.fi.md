---
lang: fi
id: clean-data
slug: poikkeamat
title: "Tee poikkeamat näkyviksi"
goal: "Säilytä hylätyt tunnisteet ja alkuperäiset arvot tarkistusta varten."
status: published
check:
  prompt: "Mitä teet kysymysmerkille?"
  answer: 1
  options:
    - ["Korvaan sen yhdellä","Tämä keksisi puuttuvan paikan."]
    - ["Raportoin sen alkuperäisen tunnisteen kanssa","Tiedon omistaja voi selvittää arvon myöhemmin."]
    - ["Jätän koko lähdön mainitsematta","Silloin puute ei näy vastaanottajalle."]
---

## Harjoitus

Laske portista riippumatta kaikki kelpaamattomat rivit. Käytä PowerShellissä edellisen jakson $rows-muuttujaa tai lue aineisto uudelleen. Vertaa tulosta Bashin raporttiin.

Päätä erikseen, saako hylätyt rivit sisältävän raportin lähettää suunnittelijalle lopullisena.

```powershell
$rows = Import-Csv ./trips.csv
$rows | Where-Object { $_.seats -notmatch '^[1-9]$' } | Select-Object id,seats
```

```bash
awk -F, 'NR > 1 {sub(/\r$/, "", $3); if ($3 !~ /^[1-9]$/) print $1, $3}' trips.csv
```

## Tarkista tulos

Kirjaa R3 arvolla 0 ja R6 arvolla ?. Tarkista että neljä hyväksyttyä ja kaksi hylättyä kattavat kuusi riviä. Älä korjaa alkuperäistä arvaamalla.

<details><summary>Vertaa malliratkaisuun</summary><p>Viisi on portin B vahvistettujen paikkojen osasumma. Ennen lopullista raporttia selvitä, onko nolla sallittu ja mitä kysymysmerkki tarkoittaa.</p></details>
