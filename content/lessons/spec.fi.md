---
lang: fi
id: spec
slug: vaatimus
title: "Muuta vaatimus testiksi"
goal: "Kirjoita paikkarajasta yksiselitteinen ehto ennen toteutuksen lukemista."
status: published
check:
  prompt: "Mikä rajatapaus kannattaa nimetä erikseen?"
  answer: 2
  options:
    - ["Paljon ylimääräisiä paikkoja","Molemmat vertailut voivat onnistua."]
    - ["Pelkkä tiedoston olemassaolo","Se ei osoita varausehdon toteutumista."]
    - ["Paikkoja on täsmälleen pyydetty määrä","Yhtäsuuruus paljastaa väärän vertailuoperaattorin."]
---

## Harjoitus

Tallenna **release.test.mjs** omaan tyhjään kansioon. Tavoite on hyväksyä positiivinen kokonaislukupyyntö, jos paikkoja on vähintään sama määrä. Vapaita paikkoja voi olla nolla. Molempien arvojen on oltava kokonaislukuja.

Tee tulostaulukko pareille (1,1), (0,1), (3,2), (3,0) ja (3,1.5). Ensimmäinen arvo on kapasiteetti.

## Tarkista tulos

Nimeä rajatapaus, jonka tavallinen kahden paikan pyyntö kolmesta ei paljasta. Varmista päätteessä **node --version** ennen seuraavaa jaksoa.

<details><summary>Vertaa malliratkaisuun</summary><p>Odotukset ovat tosi, epätosi, tosi, epätosi ja epätosi. Viimeisen paikan tapaus erottaa pienemmän ja enintään yhtä suuren pyynnön.</p></details>
