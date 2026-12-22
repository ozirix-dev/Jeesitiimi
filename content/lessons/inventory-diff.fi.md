---
lang: fi
id: inventory-diff
slug: erot
title: "Luokittele erot molempiin suuntiin"
goal: "Erota sisältömuutos puuttuvasta ja uudesta tiedostosta."
status: published
check:
  prompt: "Mikä jäisi huomaamatta yhdellä kierroksella Expected-avaimissa?"
  answer: 0
  options:
    - ["Uusi draft.txt","Nimeä ei ole hyväksytyssä aineistossa."]
    - ["Puuttuva notice.txt","Nimi tulee vastaan ensimmäisellä kierroksella."]
    - ["Muutettu map.txt","Molemmista indekseistä löytyy sama avain."]
---

## Harjoitus

Täydennä Compare-Inventory kohdassa TODO 3. Käy ensin läpi Expected.Keys. Jos avain puuttuu Actual-indeksistä, tulosta MISSING ja nimi. Jos avain löytyy mutta tiiviste eroaa, tulosta CHANGED ja nimi.

Käy sen jälkeen läpi Actual.Keys. Tulosta EXTRA vain vertailuversiosta puuttuville nimille. Käytä välilyöntiä tilan ja nimen välissä. Älä lisää muita tekstejä funktion tulosvirtaan.

```powershell
pwsh -NoProfile -File ./audit.ps1 -SelfTest
pwsh -NoProfile -File ./audit.ps1 -Baseline baseline -Candidate candidate
```

## Tarkista tulos

SelfTest odottaa kolmea riviä lajiteltuna ja saman aineiston vertailussa nollaa riviä. Aja nyt myös todellinen kansiovertailu. Tuloste voi olla oikein, vaikka paluukoodi olisi vielä väärä.

<details><summary>Vertaa malliratkaisuun</summary><p>ContainsKey erottaa puuttuvan avaimen muuttuneesta arvosta. Käytä elseif-haaraa, jotta yksi tiedosto ei saa kahta eri tilaa. Tyhjä tulos merkitsee yhtäläisyyttä vasta onnistuneen luvun jälkeen.</p></details>
