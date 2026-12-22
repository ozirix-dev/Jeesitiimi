---
lang: fi
id: inventory-index
slug: sisalto
title: "Vertaa sisältöä tavumäärän sijaan"
goal: "Erota samankokoiset sisällöt tiedostotiivisteellä."
status: published
check:
  prompt: "Miksi sama tiedostokoko ei riitä?"
  answer: 2
  options:
    - ["Pituus on aina merkkimäärä.","Tiedoston Length ilmoittaa tavumäärän."]
    - ["Polut ovat samat.","Kansioiden nimet erottavat polut."]
    - ["Sisältö voi vaihtua tavumäärän säilyessä.","Lake ja Hill osoittavat tämän käytännössä."]
---

## Harjoitus

Aja ensin komennot molemmille map-tiedostoille. Vertaa pituuksia ja Hash-arvoja. Korvaa TODO 2:ssa Length-arvo kutsulla, joka lukee nykyisen kohteen FullName-polun ja tallentaa sen SHA256-tiivisteen.

Indeksissä avaimena on tiedoston nimi. Säilytä kirjainkoon huomioiva vertailu, koska julkaisukohde voi erottaa tiedostonimet kirjainkoon perusteella.

```powershell
Get-Item ./baseline/map.txt, ./candidate/map.txt | Select-Object Name, Length
Get-FileHash -LiteralPath ./baseline/map.txt, ./candidate/map.txt -Algorithm SHA256
```

## Tarkista tulos

Älä vertaa polkuja tai koko tulosobjektia arvoina. Sama keep.txt esiintyy eri kansioissa eri poluilla. Selitä myös, miksi eri rivinvaihdot voivat näkyä erona.

<details><summary>Vertaa malliratkaisuun</summary><p>Käytä lauseketta (Get-FileHash -LiteralPath $item.FullName -Algorithm SHA256).Hash. Vertailu koskee tiedoston tavuja. Hyväksytyn lähteen valinta on erillinen päätös.</p></details>

[Lue lisää · learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash)
