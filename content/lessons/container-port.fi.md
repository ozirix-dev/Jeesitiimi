---
lang: fi
id: container-port
slug: porttiohjaus
title: "Jäljitä yhteys portista toiseen"
goal: "Erotat selaimen osoitteen kontin sisäisestä kuunteluportista."
status: published
check:
  prompt: "Miksi portti 8000 ei toimi tässä?"
  answer: 2
  options:
    - ["Molempien porttien on oltava samat.","Isännän ja kontin portit voivat erota."]
    - ["Paikallinen osoite estää selaimen käytön samalla koneella.","Saman koneen selain voi käyttää paikallista osoitetta."]
    - ["Palvelin kuuntelee porttia 8080.","Kohdeportin pitää vastata sovelluksen asetusta."]
---

## Harjoitus

Piirrä reitti selaimesta Pythonin HTTPServer-kutsuun. Lue ports-rivi vasemmalta oikealle. Merkitse isäntäkoneen osoite, isäntäkoneen portti ja kontin kohdeportti. Vertaa viimeistä lukua palvelimen kuunteluporttiin.

Korjaa vain jälkimmäinen porttinumero. Säilytä paikallinen sidonta. Tarkasta uudelleen config-tulosteen arvot published ja target.

## Tarkista tulos

Kirjoita oikea selaimen osoite ja ennusta, voisiko kontin sisäinen mittaus onnistua myös alkuperäisellä ohjauksella.

<details><summary>Vertaa malliratkaisuun</summary><p>Oikea rivi on 127.0.0.1:18080:8080. Selain käyttää osoitetta http://127.0.0.1:18080/. Sisäinen mittaus ohittaa ulkoisen porttiohjauksen.</p></details>

[Lue lisää · docs.docker.com](https://docs.docker.com/reference/compose-file/services/)
