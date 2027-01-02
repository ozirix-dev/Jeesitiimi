---
id: container
lang: fi
title: Kontti
summary: Kontti suorittaa sovellusta kuvasta omassa ympäristössään ja jakaa isäntäkoneen ytimen.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - container
  - docker-kontti
  - eristetty prosessi
related:
  - image
  - port-mapping
  - health-check
sources:
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
  - title: Docker – Networking overview
    url: https://docs.docker.com/engine/network/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Kontti käynnistää yhden tai useita prosesseja valmiista kuvasta. Oletuksena
kontilla on oma näkymä tiedostoihin, prosesseihin ja verkkoon. Asetuksilla
voi jakaa esimerkiksi isäntäkoneen hakemiston kontin kanssa.

## Selkokielellä

Kontti on kuin muuttolaatikko, jossa on sovellus ja kaikki sen tarvitsemat
kirjastot. Laatikon voi avata missä tahansa koneessa, jossa on Docker, ja
sisältö toimii samalla tavalla. Koneelle ei tarvitse asentaa sovelluksen
vaatimia versioita.

## Teknisemmin

Kontti ei käynnistä omaa käyttöjärjestelmää. Se jakaa isäntäkoneen ytimen ja
käyttää ytimen ominaisuuksia eristämiseen. Siksi käynnistys kestää noin
sekunnin, kun virtuaalikoneen käynnistys kestää kymmeniä sekunteja.

Kontti saa:

- **Oman tiedostojärjestelmän.** Se ei näe isäntäkoneen tiedostoja, ellei niitä
  erikseen liitetä.
- **Oman näkymän järjestelmään.** Omien prosessien lista, omat verkkorajapinnat
  ja oma isäntänimi.
- **Asetettavat rajat.** Muistin ja suorittimen käyttöä voi rajoittaa.

Kontti kirjoittaa muutokset ohueen kirjoitettavaan kerrokseen. Kun kontti
poistetaan, sen kirjoitettava kerros katoaa. Nimettyyn taltioon tai liitettyyn
isäntäkoneen hakemistoon tallennetut tiedot säilyvät kontin poistamisen jälkeen.

Eristyksen vahvuus on eri asia kuin virtuaalikoneessa: saman ytimen jakavat
kontit on erotettu ytimen avulla, kun taas virtuaalikoneet on erotettu
laitetasolla.

## Käytännön esimerkki

```bash
docker run --rm -p 127.0.0.1:8080:80 nginx:alpine
```

Tämä käynnistää väliaikaisen kontin ja välittää isäntäkoneen portin 8080 kontin
porttiin 80. Selain osoitteessa `http://127.0.0.1:8080` näkee kontin sisällön.
`--rm` poistaa kontin, kun se pysähtyy.

## Yleisimmät virhekäsitykset

- **"Kontti on kevyt virtuaalikone."** Kontti ei käynnistä käyttöjärjestelmää.
  Se on eristetty prosessi, joka jakaa isäntäkoneen ytimen.
- **"Kontin sisältä löytyy aina Linux."** Windows-kontit ovat eri asia, ja macOS:llä
  Linux-kontit ajetaan Docker Desktopin hallitsemassa pienessä virtuaalikoneessa.
- **"Kontin poistaminen poistaa vain prosessin."** Se poistaa myös kontin
  oman kirjoitettavan kerroksen.

## Aiheeseen liittyvät käsitteet

Kontin ymmärtäminen vaatii kuvan, porttiohjauksen ja terveystarkistuksen
käsitteet.

## Lähteet

- Dockerin johdanto kuvaa kontin, kuvan ja rekisterin erot.
- Dockerin verkko-ohje selittää, miten kontit näkevät verkon.
