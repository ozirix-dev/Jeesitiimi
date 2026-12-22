---
lang: fi
id: domain-plan
slug: vaihtosuunnitelma
title: "Suunnittele Pages-nimen käyttöönotto"
goal: "Erota palvelun verkkotunnusliitos ja DNS-tietueen muutos toisistaan."
status: published
check:
  prompt: "Mitä tehdään ennen ulkoisen CNAME-tietueen vaihtoa?"
  answer: 0
  options:
    - ["Liitetään nimi oikeaan Pages-projektiin","Palvelun pitää tunnistaa sille tuleva verkkonimi."]
    - ["Ostetaan toinen verkkotunnus","Harjoituksen aliverkkotunnus riittää."]
    - ["Muutetaan kaikki vyöhykkeen tietueet","Tehtävä koskee vain yhtä nimeä."]
---

## Harjoitus

Laadi kuvitteellinen vaihtosuunnitelma Cloudflare Pagesille ulkoisen DNS-palvelun aliverkkotunnuksella. Kirjaa vanha arvo, vastuuhenkilö ja toimiva lähtösivu. Suunnittele ensin nimen lisääminen Pages-projektiin ja vasta sitten palvelun osoittama CNAME-tietue.

Määrittele havainto, joka keskeyttäisi vaihdon. Älä avaa oikean projektin hallintaa.

## Tarkista tulos

Suunnitelmassa pitää olla tarkistus suoralle Pages-osoitteelle, nimen aktivoinnille, varmenteelle, juurelle sekä tunnetulle alasivulle. Määrittele paluupäätös ennen muutosta.

<details><summary>Vertaa malliratkaisuun</summary><p>Pelkkä CNAME ei liitä nimeä Pages-projektiin. Jos suora kohde on jo rikki, korjaa ensin sovellus. Palautuksessa huomioi myös vanhan ja uuden vastauksen välimuistit.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/custom-domains/)
