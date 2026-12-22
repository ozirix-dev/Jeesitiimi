---
lang: fi
id: inventory-demo
slug: piilotettu-tiedosto
title: "Todista tarkistimen löytävän piilotetun eron"
goal: "Luovuta toistettava testi, joka paljastaa puutteellisen tiedostoluettelon."
status: published
check:
  prompt: "Mikä osoittaa, että testasit juuri luettelointia?"
  answer: 2
  options:
    - ["Vaihdoin sekä tiedostoa että skriptiä samalla kertaa.","Syy jää epäselväksi."]
    - ["Ajoin pelkän SelfTest-kokeen.","Se ohittaa tiedostojärjestelmän."]
    - ["Vain Force-valitsimen poistaminen muuttaa tulosta.","Muut ehdot pysyvät samoina molemmissa ajoissa."]
---

## Itsenäinen näyttö

Luo vertailukansiosta kaksi uutta harjoituskopiota. Varmista ensin niiden vastaavuus. Lisää vain toiseen uusi tiedosto nimeltä [draft].txt käyttäen kirjaimellista polkua. Merkitse se Windowsin tiedoston ominaisuuksissa piilotetuksi.

Vertaa kopioita molempiin suuntiin ja tallenna komennot, tulosteet sekä koodit. Tee vielä koe omalla skriptikopiolla, josta poistat vain Force-valitsimen. Luovuta toimiva versio ja selitä kokeen rajat.

## Tarkista tulos

Toiseen suuntaan tulos on EXTRA, toiseen MISSING. Molempien eroajojen koodi on 1. Vertaa tulosta ilman Force-valitsinta saamaasi tulokseen. Kirjaa myös, mitä alikansioille tapahtuu.

<details><summary>Vertaa malliratkaisuun</summary><p>Ilman piilotettuja tiedostoja molemmat luettelot näyttävät samoilta. SelfTest käsittelee valmiita indeksejä, joten se ei yksin havaitsisi tätä virhettä. Säilytä alkuperäiset testiaineistot.</p></details>
