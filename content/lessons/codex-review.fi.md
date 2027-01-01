---
lang: "fi"
id: "codex-review"
slug: "katselmointi"
title: "Katselmoi kuin toinen tekijä"
goal: "Löydä vika ennen malliratkaisua, valitse tilanteeseen sopiva tarkistus ja sido tulos oikeaan versioon."
status: "published"
check: {"prompt":"v7 läpäisi tarkistuksen ja v8 muuttaa järjestystä. Miten kuvaat tilaa?","answer":2,"options":[["Merkitsen myös v8:n valmiiksi.","Muuttunutta järjestystä ei ole vielä tarkistettu."],["Poistan tuntemattoman tiedoston ja hyväksyn.","Tuntematon tiedosto voi kuulua toiselle. Selvitä alkuperä ensin."],["Kirjaan v8:n tarkistamattomaksi ja selvitän tiedoston alkuperän.","Aiempi tulos ei kata myöhempää muutosta. Tuntematonta tiedostoa ei pidä poistaa tai ajaa selvittämättä sen tarkoitusta."]]}
---

**B5 · 4 × 90 min.** Käytä erillistä vikakopiota sekä T4-korttia. Älä kokeile työpöydän etäohjausta oikealla käyttäjätilillä.

Katselmointi alkaa vertaamalla sovittuja ehtoja toteutukseen. Kirjoita oma havainto ennen kuin luet tekijän yhteenvedon. Hyvä havainto kertoo syötteen, odotuksen, havaitun tuloksen, seurauksen ja tavan toistaa koe.

Automaattinen tarkistus eli CI koskee tarkastettua versiota ja ajettuja kokeita. Uusi muutos tarvitsee uuden näytön. Vihreä tulos ei yksin kerro, että kaikki tarpeelliset tapaukset oli ylipäätään huomioitu.

**Esimerkki.** T4:n v7 sai hyväksyvän kommentin, mutta v8 muutti järjestystä. Jos rinnalla on tuntematon tiedosto, selvitä ensin sen alkuperä. Älä sisällytä sitä toimitukseen tai suorita sen sisältöä.

**Vertaa turvallisesti.** Käytä editorin vertailua kahdelle tiedostolle. Jos käytät paikallista Git-harjoitushaaraa, alla olevilla komennoilla näet tilan, erot ja tallennetun version. Tarkista uudet tiedostot erikseen.

```
git status --short
git diff -- valitsin.py
git diff --cached
git rev-parse --short HEAD
```

## Kokeile tätä tehtävänantoa

> Arvioi tämä harjoituskopio vain lukemalla. Vertaa muutosta perusvaatimukseen ennen tekijän yhteenvetoa. Etsi yksi pienin vastaesimerkki. Kerro, mikä on havainto, mikä oletus ja mitä jäi ajamatta. Älä korjaa tiedostoja tai julkaise.

## Neljä työpajaa

### B5.1 · Riko yksi oletus

**a)** Tee omasta valmiista versiosta erillinen vikakopio. Vaihda siinä vain kestorajan vertailu tiukaksi. Ennusta vaikutus ennen ajoa.

**b)** Aja kohdekoe vikakopiossa ja varmista, että se havaitsee virheen. Palaa koskemattomaan versioon ja toista koe.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Testi 02 erottaa 45 minuutin rajavirheen. Jos testi pysyy vihreänä, tarkista ensin ajettu kansio ja muuttuiko todella oikea vertailu. Älä vie vikakopiota toimitukseen.</p></details>

### B5.2 · Katselmoi puhtaalta pöydältä

**a)** Vaihda työ parin kanssa tai tee uusi oma katselmus tauon jälkeen ilman vanhaa raporttia. Tarkista muuttuneet ja uudet tiedostot.

**b)** Kirjaa löydös tai perustele kattavuuden rajat kahdella kokeella. Merkitse erikseen itsenäinen tarkastus ja oma tarkastus.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Esitä pienin syöte, havainto, vaikutus ja vaatimus. Omalla toisella lukukerralla ei voi väittää toisen henkilön tarkastaneen työtä. Ilman vikaa kerro mitä todella tarkistit.</p></details>

### B5.3 · Valitse työväline

**a)** Valitse tarkistuskeino Python-funktiolle, kuvitteellisen verkkolomakkeen näppäimistökäytölle ja vain työpöydällä näkyvälle asetukselle.

**b)** Perustele kussakin tapauksessa, miten vältät työpöydän häirinnän. Kirjoita, milloin tehtävä kannattaa jättää odottamaan.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Funktiolle paikallinen testi. Selaimessa ensisijaisesti Playwright eristetyssä istunnossa. Computer Use vain tarpeeseen ja luvalla. Jos työpöytä on käytössä, sovi erillinen aika. Tässä kaikki kolme ovat valintatehtäviä.</p></details>

### B5.4 · Päätös oikeasta versiosta

**a)** Tee T4:stä katselmointitaulukko, jossa on tarkistettu versio, nykyversio, puuttuva näyttö ja riski.

**b)** Kirjoita enintään 65 sanan pysäytysviesti (HOLD) ja nimeä täsmällinen ehto, jolla työ palaa arvioitavaksi.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>v7 tarkistettu, v8 avoin. Selvitä uusi tiedosto, vertaa muutos, aja saman version kokeet ja tarkista järjestys uudelleen. Myönteinenkään arvio ei anna julkaisulupaa.</p></details>

## Palauta jaksosta

Oma katselmus, vastaesimerkki, työkalun valinta ja perusteltu etenemis- tai pysäytyspäätös. Nimeä tarkastaja ja versio.

Merkitse portfolio.csv:hen jokaisesta työpajasta molemmat vastaukset, perustelu, lähde tai testi sekä yksi tarkistuksen jälkeinen parannus. Vastaa myös jaksotarkistukseen ja perustele valintasi.
