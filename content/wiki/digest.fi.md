---
id: digest
lang: fi
title: Tiiviste
summary: Tiiviste on tiedoston tavuista laskettu arvo, jolla voi varmistaa, että sisältö on täsmälleen sama kuin vertailukohdassa.
status: published
level: beginner
topics:
  - security-privacy
synonyms:
  - digest
  - hash
  - tarkistussumma
  - sormenjälki
related:
  - image
  - exit-code
sources:
  - title: NIST – FIPS 180-4, Secure Hash Standard
    url: https://csrc.nist.gov/pubs/fips/180-4/upd1/final
  - title: Docker – Image digests
    url: https://docs.docker.com/dhi/core-concepts/digests/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tiiviste on kiinteän mittainen arvo, joka lasketaan tiedoston tavuista. Jos
tiedoston sisältö muuttuu, myös tiiviste muuttuu.

## Selkokielellä

Tiiviste on kuin sormenjälki. Se ei kerro, mitä tiedostossa lukee, mutta se
kertoo, onko tiedosto sama kuin se, jota vasten sitä verrataan. Yksi muuttunut
tavu riittää muuttamaan jäljen.

## Teknisemmin

Yleisiä algoritmeja ovat SHA-256 ja SHA-512. Molemmat tuottavat kiinteän
mittaisen tulosteen riippumatta syötteen koosta.

Tärkeä rajoitus: tiiviste ei osoita alkuperää. Jos joku vaihtaa sekä tiedoston
että tiivisteen, vertailu ei huomaa mitään. Siksi tiiviste pitää saada
luotettavasta lähteestä, esimerkiksi samasta allekirjoitetusta julkaisusta.

Tiiviste ei myöskään ole salaus. Siitä ei voi palauttaa alkuperäistä sisältöä.

## Käytännön esimerkki

Windows PowerShellissä:

```powershell
Get-FileHash .\asennus.exe -Algorithm SHA256
```

Linuxissa ja macOS:ssä:

```bash
sha256sum asennus.exe
```

Vertaa tulosta julkaisijan ilmoittamaan arvoon. Jos arvot eroavat, tiedosto ei
ole se, jota julkaisija tarkoitti.

Konttikuvien yhteydessä tiiviste kertoo täsmällisen sisällön. Tagi voidaan
siirtää uuteen kuvaan, mutta tiiviste ei muutu.

## Yleisimmät virhekäsitykset

- **"Tiiviste todistaa, että tiedosto on turvallinen."** Se todistaa vain, että
  sisältö on sama kuin vertailukohta. Turvallisuus on eri kysymys.
- **"Tiiviste on salaus."** Se on yksisuuntainen tiivistefunktio, ei salaus.
- **"Sama tiedostonimi riittää."** Nimi ei kerro sisällöstä mitään.

## Aiheeseen liittyvät käsitteet

Tiiviste liittyy konttikuvaan ja paluukoodiin: tarkistustyökalu ilmoittaa
tuloksen paluukoodilla.

## Lähteet

- NIST:n FIPS 180-4 määrittelee SHA-perheen algoritmit.
- Dockerin tiivisteiden ohje selittää kuvatiivisteen käytön.
