---
lang: fi
id: dns-map
slug: nimiketju
title: "Piirrä nimipalvelun ketju"
goal: "Tunnista nimen, verkkoyhteyden ja sivun vastuunrajat."
status: published
check:
  prompt: "Mikä tieto kuuluu nimikyselyyn?"
  answer: 0
  options:
    - ["trips.example.test","Tämä on osoitteen palvelinnimi."]
    - ["/trail","Polku välitetään HTTP-pyynnössä."]
    - ["https://","Tämä kuvaa yhteyden käyttämää menetelmää."]
---

## Harjoitus

Avaa **zone.txt**. Se on harjoitusloki. Kaikki nimet ovat esimerkkejä. Älä tee verkkokyselyjä tai asetusmuutoksia. Piirrä ketju selaimesta nimipalvelun kautta kohdepalveluun. Lisää siihen erilliset kohdat nimelle, TLS-varmenteelle ja HTTP-polulle.

Merkitse osoitteesta https://trips.example.test/trail mikä osa kuuluu DNS:lle.

## Tarkista tulos

Jos vaihtaisit polun muotoon /map, mitä nimelle tapahtuisi? Etsi lokista havainto, joka erottaa saman nimen kaksi eri polkua.

<details><summary>Vertaa malliratkaisuun</summary><p>Nimi pysyy samana. DNS käsittelee nimeä trips.example.test. Kello 10.09 juuripolku toimii ja /trail antaa 404-vastauksen.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/)
