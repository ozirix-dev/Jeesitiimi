---
lang: fi
id: checks
slug: tarkistukset
title: "Yhdistä testit oikeaan versioon"
goal: "Arvioi, todistavatko tarkistukset juuri nyt katselmoitavan muutoksen toimivuuden."
status: published
check:
  prompt: "Uusi tarkistus on jonossa. Mikä on oikea tilannekuva?"
  answer: 0
  options:
    - ["Yksi vaadittu näyttö puuttuu","Keskeneräisellä tarkistuksella ei vielä ole lopputulosta."]
    - ["Muutos on varmasti rikki","Aiempi virhe koskee toista versiota."]
    - ["Rakennetarkistus riittää","Esimerkkiprojekti vaatii lisäksi navigointitestin."]
---

## Tutki harjoituksen testituloksia

Muutosehdotuksen uusin versio on **b42c102**. Tässä kuvitteellisessa projektissa vaaditaan sekä rakennetarkistus että selaintesti samalle ehdotuksen versiolle.

```text
a42c101   markup      PASS
a42c101   navigation  FAIL
b42c102   markup      PASS
b42c102   navigation  PENDING
```

Kirjaa, mitä voit päätellä ja mikä on vielä kesken. Älä laske vanhan version onnistumisia uuden hyväksi.

## Määrittele selaintesti

Avaa oikea versio. Tarkista näkyvä teksti, siirry linkkiin sarkaimella ja paina Enter. Vertaa osoitteen loppua kohdeotsikon tunnisteeseen. Avaa lisäksi vanha suora #kohde-osoite erikseen. Nimeä otsikko, johon kummankin kuuluu osua.

## Tarkista tulos

Päivitä päätös, jos saman tunnisteen navigation-tulos muuttuu onnistuneeksi. Selvitä myös, mitä testi oikeasti kattaa. Tämän harjoituksen säännöt ovat esimerkkiprojektin omia.

<details><summary>Vertaa malliratkaisuun</summary><p>Odota b42c102-version navigation-tulosta. Varmista, että koe kattaa uuden linkin ja vanhan suoran osoitteen. Molempien pitää osua Rantapolku-otsikkoon. Tarkista vielä, että ehdotuksen tunniste ei vaihtunut.</p></details>
