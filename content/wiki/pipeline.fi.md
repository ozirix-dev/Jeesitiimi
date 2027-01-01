---
id: pipeline
lang: fi
title: Käsittelyketju
summary: Käsittelyketju vie edellisen komennon tulosteen seuraavan käsiteltäväksi, jolloin pieniä työkaluja voi yhdistää.
status: published
level: beginner
topics:
  - automation
synonyms:
  - pipeline
  - putki
  - komentoketju
related:
  - csv
  - terminal
  - exit-code
sources:
  - title: POSIX – Shell Command Language, Pipelines
    url: https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html
  - title: Microsoft – about_Pipelines
    url: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Käsittelyketju yhdistää komentoja niin, että yhden tuloste siirtyy seuraavan
syötteeksi. Jokainen vaihe tekee yhden asian.

## Selkokielellä

Käsittelyketju on kuin tehdaslinja. Ensimmäinen asema leikkaa, toinen mittaa ja
kolmas pakkaa. Kukaan ei tee kaikkea yksin.

## Teknisemmin

Bashissa ja PowerShellissä ketju kirjoitetaan pystyviivalla:

```bash
cat retket.csv | grep Luhanka | wc -l
```

```powershell
Import-Csv .\retket.csv | Where-Object paikkakunta -eq "Luhanka" | Measure-Object
```

Erot toteutuksessa:

| Ympäristö | Välitystapa |
| --- | --- |
| Bash, sh | Tekstivirta |
| PowerShell | Objektivirta |

PowerShell välittää objekteja, joten kenttiin voi viitata nimellä. Bash välittää
tekstiä, joten kentät pitää jäsentää erikseen.

Ketjun paluukoodi on oletuksena viimeisen komennon koodi. Se voi peittää
aiemman epäonnistumisen, jos sitä ei käsitellä.

## Käytännön esimerkki

```bash
grep -c "Luhanka" retket.csv
```

Sama asia ilman ketjua on usein selkeämpi. Ketju kannattaa rakentaa vasta, kun
yhden komennon vaihtoehdot eivät riitä.

## Yleisimmät virhekäsitykset

- **"Pitkä ketju on tehokas."** Se on usein vaikea lukea ja virhealtis.
- **"Ketju pysähtyy ensimmäiseen virheeseen."** Oletuksena ei pysähdy.
- **"Bashin ja PowerShellin ketjut toimivat samoin."** Välitystapa eroaa
  merkittävästi.

## Aiheeseen liittyvät käsitteet

Käsittelyketju liittyy CSV:hen, päätteeseen ja paluukoodiin.

## Lähteet

- POSIX-määrittely kuvaa putkien toiminnan.
- Microsoftin ohje kuvaa PowerShellin objektiputket.
