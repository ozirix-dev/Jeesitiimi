---
id: baseline
lang: fi
title: Vertailuversio
summary: Vertailuversio on ennalta valittu aineisto tai tila, johon uutta ehdokasta verrataan. Ilman sitä muutos ei ole mitattavissa.
status: published
level: intermediate
topics:
  - automation
synonyms:
  - baseline
  - lähtötaso
  - vertailukohta
related:
  - snapshot
  - regression
  - check
sources:
  - title: NIST – Performance Measurement Guide
    url: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
  - title: Git – git-diff documentation
    url: https://git-scm.com/docs/git-diff
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Vertailuversio on kiinnitetty lähtökohta, johon myöhempää tulosta verrataan.
Se tekee muutoksesta mitattavan ja toistettavan.

## Selkokielellä

Vertailuversio on kuin lähtöviiva juoksukilpailussa. Ilman viivaa kukaan ei voi
sanoa, paraniko aika vai huononiko.

## Teknisemmin

Vertailuversio voi olla:

| Kohde | Esimerkki |
| --- | --- |
| Tiedostot | Tiedostoluettelo tiivisteineen |
| Suorituskyky | Mitattu aika ja ympäristö |
| Testitulos | Testiajon tulos tietyllä revisiolla |
| Sisältö | Julkaistu versio ja sen päivämäärä |

Hyvä vertailuversio kirjaa myös olosuhteet. Pelkkä luku "18,69 s" ei tarkoita
mitään, jos ei tiedetä laitetta, aineistoa ja ajoajankohtaa.

Vertailuversio vanhenee. Kun ympäristö muuttuu, vanha luku ei ole enää
vertailukelpoinen, ja uusi lähtötaso pitää mitata.

## Käytännön esimerkki

```powershell
Get-ChildItem -Recurse -File | ForEach-Object {
  [pscustomobject]@{
    Path = $_.FullName
    Hash = (Get-FileHash $_.FullName -Algorithm SHA256).Hash
  }
} | Export-Csv baseline.csv -NoTypeInformation
```

Myöhemmin sama komento tuottaa uuden listan, ja erot kertovat, mikä muuttui.

## Yleisimmät virhekäsitykset

- **"Vertailuversio on vain vanha tiedosto."** Se on valittu ja dokumentoitu
  lähtökohta, ei mikä tahansa kopio.
- **"Vertailu on aina mahdollista jälkikäteen."** Ei ole, jos lähtötasoa ei
  tallennettu.
- **"Yksi mittaus riittää."** Kertaluonteinen tulos voi olla sattumaa.

## Aiheeseen liittyvät käsitteet

Vertailuversio liittyy tilannekuvaan, toiminnan rikkoutumiseen ja tarkistukseen.

## Lähteet

- NIST:n ohje kuvaa mittaamisen ja vertailutason periaatteet.
- Gitin `git-diff`-dokumentaatio kuvaa vertailun kahden version välillä.
