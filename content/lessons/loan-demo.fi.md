---
lang: fi
id: loan-demo
slug: muuttunut-varasto
title: "Testaa kahden lampun uusi toimituserä"
goal: "Näytä, että epäonnistunut pyyntö säilyttää myös aiemmin tehdyn lainan."
status: published
check:
  prompt: "Mikä havainto osoittaa oikean peruutusrajan?"
  answer: 0
  options:
    - ["Ensimmäinen laina jää voimaan ja uuden yrityksen muutokset peruuntuvat.","Aiemmin vahvistettu tapahtuma säilyy."]
    - ["Kaikki saldot palautuvat lähtöarvoihin.","Se poistaisi ensimmäisenkin onnistumisen."]
    - ["Toinen laina kirjataan nollamäärillä.","Hylätystä pyynnöstä ei synny lainaa."]
---

## Itsenäinen näyttö

Aloita uudesta työkopiosta. Kasvata alkusaldo kahteen lamppuun ja pidä telttojen määrä kolmessa. Muuta ensin verify-funktion alkutila ja odotukset. Vanha kahden lampun hylkäys ei enää vastaa tilannetta. Vaihda sen tilalle kaksi telttaa ja kolme lamppua.

Lainaa sen jälkeen yksi kumpaakin. Pyydä sitten kahta telttaa ja kahta lamppua. Varmista erillisellä lukukutsulla, ettei toinen yritys rikkonut ensimmäistä lainaa. Käytä viimeinen lamppu onnistuneessa kahden teltan lainassa.

Luovuta muutos, testattu Git-paketti ja kaksikielisestä käyttöliittymästä kirjatut havainnot. Malliratkaisussa on vain alkuperäinen yhden lampun varasto.

## Tarkista tulos

Kirjaa joka vaiheesta molemmat saldot ja lainamäärä. Näytä myös, että virheellinen määrä 4 hylätään edelleen. Perustele, miksi muistikanta ja puuttuva asiakastunnistus rajaavat käytön harjoitteluun.

<details><summary>Vertaa malliratkaisuun</summary><p>Tilat ovat (3, 2, 0), (2, 1, 1), (2, 1, 1) ja (0, 0, 2). Keskimmäinen hylkäys ei saa purkaa ensimmäistä lainaa. Säilytä myös alkuperäisen version kokeet sen omassa Git-tallennuksessa.</p></details>
