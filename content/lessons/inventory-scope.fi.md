---
lang: fi
id: inventory-scope
slug: vertailupari
title: "Rakenna vertailukelpoinen julkaisukoe"
goal: "Osoita, kuinka sama tiedostomäärä ja koko voivat peittää virheen."
status: published
check:
  prompt: "Mikä tieto tekee vertailun suunnasta tärkeän?"
  answer: 2
  options:
    - ["Kumpi kansio avattiin ensin.","Avausjärjestys ei määritä vaatimusta."]
    - ["Kumman polku on lyhyempi.","Polun pituudella ei ole yhteyttä hyväksyntään."]
    - ["Kumpi kansio on hyväksytty vertailuversio.","Suunnan vaihto kääntää puuttuvan ja ylimääräisen merkityksen."]
---

## Harjoitus

Tallenna **audit.ps1** uuteen tyhjään kansioon ja lue tiedosto. Aja alla olevat komennot PowerShell 7:ssä vain siellä. Ne tekevät kaksi harjoituskansiota ja uusia tiedostoja. Jos nimet ovat jo käytössä, aloita uudessa kansiossa.

Baseline on hyväksytty vertailuversio, candidate julkaistava ehdokas. Pidä vertailukansio muuttumattomana. Aja testi erillisessä pwsh-prosessissa, jotta exit päättää vain harjoitusajon.

```powershell
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Path baseline,candidate
foreach ($dir in 'baseline','candidate') {
  New-Item -ItemType File -Path "$dir/keep.txt" -Value 'OK'
}
New-Item -ItemType File -Path baseline/map.txt -Value 'Lake'
New-Item -ItemType File -Path candidate/map.txt -Value 'Hill'
New-Item -ItemType File -Path baseline/notice.txt -Value 'Meet at 09:00'
New-Item -ItemType File -Path candidate/draft.txt -Value 'Work in progress'
pwsh -NoProfile -File ./audit.ps1 -SelfTest
$LASTEXITCODE
```

## Tarkista tulos

Kirjaa odotettavat erot ennen työkalun korjausta. Lähtöversion SelfTest ilmoittaa Classification failed. Tarkista heti ajon jälkeen $LASTEXITCODE. Jos paikallinen käytäntö estää skriptit, käytä sallittua harjoitusympäristöä.

<details><summary>Vertaa malliratkaisuun</summary><p>Map-tiedoston Lake ja Hill ovat yhtä pitkiä. Notice puuttuu, draft on ylimääräinen ja keep säilyy. Molemmissa kansioissa on kolme tiedostoa.</p></details>
