---
lang: fi
id: inventory-read
slug: tiedostoraja
title: "Määritä tarkastettavat tiedostot"
goal: "Rajaa haku tavallisiin tiedostoihin, myös piilotettuihin."
status: published
check:
  prompt: "Miksi emme lisää Recurse-valitsinta?"
  answer: 0
  options:
    - ["Alikansioiden sisältö on rajattu pois.","Samannimiset tiedostot eri alikansioissa vaatisivat myös eri avaimet."]
    - ["Se jättäisi piilotetut pois.","Piilotettujen valintaan käytetään Force-valitsinta."]
    - ["Se laskee tiivisteet automaattisesti.","Luettelointi ei laske sisältötiivisteitä."]
---

## Harjoitus

Tässä projektissa verrataan vain kahden oman paikallisen kansion juuritasoa. Oleta, että kansiot pysyvät muuttumattomina ajon ajan. Tutki Read-Inventory-funktiota. Miksi kansion olemassaolo tarkistetaan ensin? Lisää TODO 1:n luettelointiin `-Force` ja säilytä `-File` sekä `-LiteralPath`.

Luo ehdokaskansioon tyhjä alikansio. Tarkista alla olevalla komennolla, ettei se tule tiedostolistaan. Älä käytä järjestelmäkansioita tai linkitettyjä kansioita.

```powershell
Get-ChildItem -LiteralPath ./candidate -File -Force
```

## Tarkista tulos

Kokeile olematonta ehdokaspolkua. Virhekoodin kuuluu olla 2. Erottele tämä tapaus onnistuneesti luetusta tyhjästä kansiosta.

<details><summary>Vertaa malliratkaisuun</summary><p>File rajaa kohteet tiedostoihin, Force ottaa piilotetut mukaan ja LiteralPath käsittelee esimerkiksi hakasulkeet kirjaimellisesti. Tiedostolinkkien käsittely pysäytetään tässä esimerkissä.</p></details>

[Lue lisää · learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem)
