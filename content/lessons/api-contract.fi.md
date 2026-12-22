---
lang: fi
id: api-contract
slug: vastaussopimus
title: "Määritä varauksen vastaukset"
goal: "Erota onnistunut varaus, täysi retki ja tuntematon tunnus toisistaan."
status: published
check:
  prompt: "Miksi R1:n toinen vastaus on 409?"
  answer: 0
  options:
    - ["Retki löytyy, mutta paikkoja ei ole.","Pyyntö on ristiriidassa nykytilan kanssa."]
    - ["Tunnus puuttuu.","Tunnuksen puuttuminen tuottaisi tässä 404:n."]
    - ["Yhteys katkesi.","Funktio ei ota verkkoyhteyttä."]
---

## Harjoitus

Lataa booking.py tyhjään kansioon. Lue ensin kaksi viimeistä riviä. R1:llä on yksi paikka, R2 puuttuu. Ennusta kolmen kutsun vastaukset järjestyksessä ja jäljelle jäävien paikkojen määrä. Aja tiedosto päätteessä.

Tässä harjoituksessa Python-funktio palauttaa HTTP-tilakoodeja vastaavia lukuja. Käsittelemme varausta uuden resurssin luontina. Verkkopalvelua tai pysyvää varausrekisteriä ei synny.

```bash
python booking.py
```

## Tarkista tulos

Kirjoita jokaiselle vastaukselle käyttäjälle sopiva jatko-ohje. Aja ohjelma uudelleen ja selitä, miksi ensimmäinen kutsu onnistuu taas.

<details><summary>Vertaa malliratkaisuun</summary><p>201 vahvistaa varauksen, 409 kehottaa valitsemaan toisen retken ja 404 tarkistamaan tunnuksen. R1:lle jää nolla paikkaa. Jokainen ajo luo uuden muistikannan.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409)
