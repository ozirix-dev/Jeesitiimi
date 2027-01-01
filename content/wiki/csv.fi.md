---
id: csv
lang: fi
title: CSV
summary: CSV on taulukon tekstimuoto, jossa kentät erotetaan pilkulla ja rivit rivinvaihdolla.
status: published
level: beginner
topics:
  - programming
synonyms:
  - CSV
  - pilkuilla erotetut arvot
  - taulukkoteksti
related:
  - pipeline
  - file-extension
sources:
  - title: RFC 4180 – Common Format and MIME Type for CSV Files
    url: https://www.rfc-editor.org/rfc/rfc4180.html
  - title: MDN – Import and export CSV data
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

CSV on yksinkertainen tekstimuoto taulukolle. Jokainen rivi on rivi ja kentät
erotetaan sovitulla merkillä, yleensä pilkulla.

## Selkokielellä

CSV on kuin taulukko kirjoitettuna tavalliseen tekstitiedostoon. Se avautuu
Excelissä, mutta on samalla luettavissa millä tahansa ohjelmalla.

## Teknisemmin

Yksinkertainen esimerkki:

```csv
nimi,paikkakunta,paikkoja
Retki Luhanka,Luhanka,8
Retki Jyväskylä,Jyväskylä,12
```

Tärkeät säännöt:

| Sääntö | Merkitys |
| --- | --- |
| Lainausmerkit | Kenttä, jossa on pilkku tai rivinvaihto, lainataan |
| Kaksinkertainen lainaus | Lainausmerkin sisällä se kirjoitetaan kahdesti |
| Otsikkorivi | Yleinen mutta ei pakollinen |
| Eritin | Pilkku, joskus puolipiste |

Suomessa Excel käyttää usein puolipistettä desimaalipilkun vuoksi. Siksi sama
tiedosto voi näyttää erilaiselta eri asetuksilla.

CSV ei kerro tietotyyppejä. Kaikki on tekstiä, ja tulkinta tapahtuu vasta
luettaessa.

## Käytännön esimerkki

```powershell
Import-Csv .\retket.csv | Where-Object { [int]$_.paikkoja -gt 10 }
```

Suodatus toimii, kun muistetaan, että `paikkoja` on teksti ja se pitää muuntaa
luvuksi.

## Yleisimmät virhekäsitykset

- **"CSV on aina pilkkuerotettu."** Erimerkki vaihtelee.
- **"CSV säilyttää tyypit."** Ei säilytä. Kaikki on tekstiä.
- **"CSV on turvallinen muoto."** Solu, joka alkaa `=`-merkillä, voi käynnistyä
  kaavana taulukkolaskentaohjelmassa.

## Aiheeseen liittyvät käsitteet

CSV liittyy käsittelyketjuun ja tiedostopäätteeseen.

## Lähteet

- RFC 4180 kuvaa CSV-muodon ja lainaussäännöt.
- MDN:n taulukkosivu kuvaa taulukkorakenteen HTML:ssä.
