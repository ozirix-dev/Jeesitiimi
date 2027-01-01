---
id: image
lang: fi
title: Konttikuva
summary: Konttikuva on muuttumaton paketti, joka sisältää kontin tarvitsemat tiedostot, ajonaikaisen ympäristön ja käynnistyskomennon.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - image
  - docker-kuva
  - kontin kuva
related:
  - container
  - digest
sources:
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
  - title: Docker – Dockerfile reference
    url: https://docs.docker.com/reference/dockerfile/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Konttikuva on muuttumaton paketti, josta kontti käynnistetään. Se sisältää
tiedostot, ajonaikaisen ympäristön, riippuvuudet ja komennon, jolla sovellus
käynnistyy.

## Selkokielellä

Kuva on kuin pakastettu ateria ja kontti on sen lämmitys. Kuva pysyy samana,
vaikka siitä käynnistettäisiin kuinka monta konttia tahansa. Jokainen kontti saa
oman kirjoitettavan kerroksen, mutta itse kuva ei muutu.

## Teknisemmin

Kuvalla on kaksi tärkeää ominaisuutta:

- **Muuttumattomuus.** Kun kuva on rakennettu, se ei muutu. Kymmenen konttia
  samasta kuvasta käynnistyvät täsmälleen samoista tiedostoista. Muutos tehdään
  rakentamalla uusi kuva.
- **Kerrokset.** Jokainen kerros on joukko tiedostomuutoksia. Yhteiset kerrokset
  jaetaan kuvien ja konttien kesken, joten toisen kontin käynnistäminen samasta
  kuvasta on halpaa.

Kun kontti käynnistyy, se käyttää kuvan kerroksia sellaisenaan ja lisää päälle
yhden ohuen kirjoitettavan kerroksen. Sovelluksen kirjoittamat tiedot menevät
siihen, eivät kuvaan.

Kuvan voi yksilöidä tiivisteellä. Tunniste eli tagi voidaan siirtää myöhemmin
toiseen kuvaan, mutta tiiviste tarkoittaa aina täsmälleen samoja tavuja.

## Käytännön esimerkki

```bash
docker pull node:22-slim
docker image inspect node:22-slim --format '{{index .RepoDigests 0}}'
```

Ensimmäinen komento hakee kuvan rekisteristä. Toinen näyttää tiivisteen, jolla
voi varmistaa, että myöhempi käyttö viittaa samoihin tavuihin.

## Yleisimmät virhekäsitykset

- **"Tagi yksilöi kuvan pysyvästi."** Tagi on osoitin, joka voidaan siirtää.
  Tiiviste yksilöi sisällön.
- **"Kontin muutokset tallentuvat kuvaan."** Ne tallentuvat kontin
  kirjoitettavaan kerrokseen, joka katoaa kontin mukana.
- **"Kuvan koko kertyy jokaisesta kontista."** Kerrokset jaetaan, joten toinen
  kontti ei kopioi kuvaa uudelleen.

## Aiheeseen liittyvät käsitteet

Kuva liittyy konttiin ja tiivisteeseen. Tiiviste kertoo, mitkä tavut kuva
todella sisältää.

## Lähteet

- Dockerin johdanto kuvaa kuvan ja kontin suhteen.
- Dockerfilen viite kuvaa, miten kuva rakennetaan kerroksittain.
