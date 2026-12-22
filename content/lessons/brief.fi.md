---
lang: fi
id: brief
slug: toimeksianto
title: "Rajaa Retkivihkon korjaus"
goal: "Muunna käyttäjäpalaute tarkistettaviksi hyväksymisehdoiksi."
status: published
check:
  prompt: "Mikä rajaus vastaa toimeksiantoa?"
  answer: 0
  options:
    - ["Korjaa linkkikohde ja syötteen tulkinta.","Molemmilla on havaittava hyväksymisehto."]
    - ["Uudista koko ulkoasu.","Värimaailmasta ei ole vikahavaintoa."]
    - ["Vaihda vain linkin teksti.","Vanha kirjanmerkki tarvitsee toimivan kohteen."]
---

## Harjoitus

Asiakas avaa vanhan kirjanmerkin expedition.html#route. Reitin tiedot jäävät löytymättä, ja neljän hengen ryhmä saa vastauksen Full. Lataa tiedosto uuteen tyhjään kansioon nykyisten projektien ulkopuolelle. Tarkista sijainti ja tallenna lähtöversio paikallisesti Gitillä. Käytä valmista harjoitusidentiteettiä.

Sovittu sääntö on seuraava. Poista ympäröivät välilyönnit. Yksi numero 1–4 antaa Available, 5–9 antaa Full ja kaikki muu Invalid. Trail details -linkin ja vanhan kirjanmerkin pitää johtaa samaan otsikkoon. Kirjaa myös, mitä jätät työn ulkopuolelle.

```bash
git init -b main
git add expedition.html
git commit -m "Record the original trail guide"
git rev-parse HEAD
```

## Tarkista tulos

Laadi hyväksymistaulukko, jossa on havainto, odotus, toteuma ja päätös. Säilytä lähtöversion tunniste. Jos kansio kuuluu jo toiseen Git-projektiin, siirry erilliseen harjoituskansioon ennen alustamista.

<details><summary>Vertaa malliratkaisuun</summary><p>Yksi testi kattaa kirjanmerkin, toinen sivun oman linkin ja kolmas viimeisen paikan. Kirjaa lisäksi hylättävät syötteet. Tässä ei toteuteta oikeaa varausta eikä muuteta verkkotunnuksia.</p></details>
