---
id: file-extension
lang: fi
title: Tiedostopääte
summary: Tiedostopääte on nimen loppuosa, joka kertoo tiedostotyypistä. Se ei kuitenkaan takaa, mitä tiedosto todella sisältää.
status: published
level: beginner
topics:
  - windows-linux-macos
synonyms:
  - file extension
  - tiedostopääte
  - tiedostomuoto
related:
  - save
  - csv
sources:
  - title: Microsoft – Common file name extensions in Windows
    url: https://support.microsoft.com/en-us/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01
  - title: IANA – Media Types
    url: https://www.iana.org/assignments/media-types/media-types.xhtml
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tiedostopääte on tiedostonimen viimeinen osa pisteen jälkeen, esimerkiksi `.txt`
tai `.jpg`. Käyttöjärjestelmä ja ohjelmat käyttävät sitä päätöksenteossa.

## Selkokielellä

Tiedostopääte on kuin pakkauksen etiketti. Se kertoo, mitä paketissa pitäisi olla.
Etiketti voi kuitenkin olla väärä.

## Teknisemmin

Windowsissa oletuksena näkyy vain yksi pääte. Siksi tiedosto `sivu.html.txt`
näytetään muodossa `sivu.html`. Tämä on yleinen sekaannuksen syy: käyttäjä luulee
tehneensä HTML-tiedoston, mutta teki tekstitiedoston.

Tärkeitä huomioita:

| Asia | Merkitys |
| --- | --- |
| Piilotetut päätteet | Ota näkyviin ennen vianetsintää |
| Useampi piste | Viimeinen osa on pääte |
| Muuttaminen | Nimen muutos ei muuta sisältöä |
| Turvallisuus | Väärä pääte voi avata tiedoston väärässä ohjelmassa |

Tiedoston todellinen tyyppi kannattaa tarkistaa sisällöstä, ei nimestä. Esimerkiksi
kuvien ja asiakirjojen alussa on tunnistettava otsake.

## Käytännön esimerkki

PowerShellissä:

```powershell
Get-ChildItem *.txt | Select-Object Name, Length
```

Jos nimessä on `.html.txt`, se on tekstitiedosto. Selain ei tulkitse sitä HTML:ksi
ilman oikeaa päätettä tai sisältötyyppiä.

## Yleisimmät virhekäsitykset

- **"Päätteen muuttaminen muuttaa tiedoston."** Se muuttaa vain nimeä.
- **"Windows näyttää aina päätteen."** Ei näytä oletuksena.
- **"Pääte kertoo, onko tiedosto turvallinen."** Ei kerro. Se kertoo vain, mitä
  ohjelmaa yleensä käytetään.

## Aiheeseen liittyvät käsitteet

Tiedostopääte liittyy tallentamiseen ja CSV-muotoon.

## Lähteet

- Microsoftin ohje listaa yleiset tiedostopäätteet Windowsissa.
- IANA:n mediarekisteri määrittelee sisältötyypit, joita päätteet usein vastaavat.
