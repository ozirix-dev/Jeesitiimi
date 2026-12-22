---
lang: fi
id: dns-incident
slug: hairio
title: "Rajaa julkaisuhäiriö lokista"
goal: "Tee perusteltu palautuspäätös vaihtamatta toimivaa DNS-asetusta."
status: published
check:
  prompt: "Miksi uutta DNS-muutosta ei tehdä heti?"
  answer: 2
  options:
    - ["404 todistaa TTL-virheen","HTTP-vastaus ei mittaa välimuistin ikää."]
    - ["Juurisivu riittää hyväksyntään","Myös jaetun alasivun pitää toimia."]
    - ["Suorakin julkaisupolku epäonnistuu","Sama oire syntyy ilman harjoitusnimeä."]
---

## Itsenäinen näyttö

Lue lokin kaksi viimeistä mittausta. Nimeä viimeinen toimiva kerros ja ensimmäinen epäonnistuva koe. Päätä, mitä tarkistat julkaisuversiosta 19 ennen muutosten tekemistä. Laadi lyhyt tilanneviesti ja vaatimus uusintatestille.

Muuta yhtä ehtoa. Entä jos suora Pages-polku toimisi ja vain oma nimi epäonnistuisi?

## Tarkista tulos

Erota havaittu 404 oletuksesta puuttuvasta tiedostosta. Tarkista ehdotetun version 18 saatavuus, aiempi toimivuus ja palautuslupa. Älä suorita palautusta.

<details><summary>Vertaa malliratkaisuun</summary><p>Molempien osoitteiden /trail-polku epäonnistuu. Tarkista julkaistu tiedosto ja reititys. Jos vain oma nimi epäonnistuu, vertaa nimiliitosta ja nimikohtaisia sääntöjä. Varmista lopuksi sekä juuri että alasivu.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/rollbacks/)
