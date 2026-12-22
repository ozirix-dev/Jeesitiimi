---
lang: fi
id: records
slug: tietueet
title: "Valitse oikea DNS-tietue"
goal: "Perustele, miksi vaihtuva palvelunimi ja kiinteä IP-osoite käsitellään eri tavoin."
status: published
check:
  prompt: "Mikä tyyppi kuvaa nimialiasta?"
  answer: 1
  options:
    - ["A-tietue","Se ilmaisee IPv4-osoitteen."]
    - ["CNAME","Se yhdistää nimen toiseen nimeen."]
    - ["AAAA","Se ilmaisee IPv6-osoitteen."]
---

## Harjoitus

Luokittele kolme harjoituskohdetta. Ensimmäinen on IPv4-osoite 192.0.2.10, toinen IPv6-osoite 2001:db8::10 ja kolmas palvelunimi trail-demo.pages.dev.

Muodosta viimeiselle ehdotus käyttäen lokin aliverkkotunnusta. Jätä protokolla ja sivupolku pois. Säilytä myös vanhan kohteen tiedot palautusta varten.

## Tarkista tulos

Erota tietueen omistajanimi, tyyppi ja kohde. Tarkista ettei ehdotukseen jää väärää verkkotunnusta kahteen kertaan. Älä kirjoita tietuetta oikeaan palveluun.

<details><summary>Vertaa malliratkaisuun</summary><p>Vastaavat tyypit ovat A, AAAA ja CNAME. Tässä aliverkkotunnuksen CNAME osoittaa palvelunimeen. Vanha kohde on old.example.test.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/)
