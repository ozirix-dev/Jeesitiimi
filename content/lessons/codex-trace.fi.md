---
lang: "fi"
id: "codex-trace"
slug: "ensimmainen-testi"
title: "Ensimmäinen ohjelma ja punainen testi"
goal: "Seuraa yhden rivin matkaa koodissa, aja aloituskoe ja jätä vertailukelpoinen lähtötilanne."
status: "published"
check: {"prompt":"Ohjelma käynnistyy ja tulostaa listan. Mitä se osoittaa?","answer":1,"options":[["Testit läpäistiin.","Ohjelma ja testit käynnistetään erikseen."],["Tämä kutsu tuotti listan, jonka sisältö pitää tarkistaa.","Käynnistyminen ja vaatimusten mukainen tulos ovat kaksi eri havaintoa."],["Kaikki syötteet toimivat.","Yksi syöte ei kata raja-arvoja."]]}
---

**B2 · 4 × 90 min.** Kopioi vain project-kansion sisältö uuteen tyhjään kansioon. Käytä Pythonia 3.11 tai uudempaa. Avaa komentorivi tästä kansiosta. Jos python-komentoa ei löydy, käytä python3 tai py -3. Lue tiedostot ensin.

Funktio ottaa vastaan syötteen ja palauttaa arvon. Tässä syöte sisältää listan rivejä. Sanakirjasta saadaan haluttu kenttä sen nimellä. CSV:stä tuleva ”45” on tekstiä. int muuntaa sen luvuksi, mutta muunnos ei yksin tarkista sovittua kirjoitusasua.

Testi kutsuu funktiota tunnetuilla arvoilla ja vertaa tulosta odotukseen. Epäonnistuminen voi johtua ohjelmasta, testistä tai ympäristöstä. Lue viimeinen virhe ja sitä ympäröivä testi. Tarkista README ennen muutospäätöstä.

**Esimerkki.** Aloituskoodissa 45 < 45 on epätosi. P01 jää pois. P02 taas kestää 30 minuuttia. Tarkista, vaatiiko nykyinen ehto yhtään vapaata paikkaa. Päättele tulos ennen komentoa.

## Ensimmäinen ajo

Tarkista ensin polku ja neljä tiedostoa. Käytä PowerShellissä kahta ensimmäistä komentoa tai macOS- ja Linux-päätteessä kahta viimeistä.

```
Get-Location
Get-ChildItem -Name

pwd
ls -1
```

Aja seuraavat erikseen. Tarkista paluukoodi heti kunkin jälkeen komennolla `$LASTEXITCODE` PowerShellissä tai `echo $?` Bashissa. Virheitä odotetaan alussa. Jos kokeita löytyy nolla, tarkista kansio.

```
python --version
python -B -m unittest -v
python -B valitsin.py
```

## Kokeile tätä tehtävänantoa

> Selitä valitsin.py aloittelijalle rivi kerrallaan P01:n ja P02:n avulla. Vertaa perusvaatimukseen. Erottele oma ennusteesi ja todellisuudessa ajettu tulos. Älä vielä muokkaa tai aja ohjelmaa.

## Neljä työpajaa

### B2.1 · Valmistele kopio

**a)** Tee tämän sivun ohjeiden mukainen erillinen kopio. Lue neljä tiedostoa, tarkista niiden nimet ja kirjoita pysäytysehto.

**b)** Tallenna lähtötila kopiona tai paikalliseen Gitiin. Merkitse tunnus ja mistä saat alkuperäisen takaisin.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Kopioi vain kansio project. Lähtötilassa ovat README.md, pajat.csv, valitsin.py ja test_valitsin.py. Älä jatka väärässä projektissa tai sekoita opettajan mallia mukaan.</p></details>

### B2.2 · Seuraa yhtä silmukkaa

**a)** Kirjaa riveille P01, P02 ja P04 kesto, taso, vapaat sekä kummankin nykyisen vertailun totuusarvo haussa 45, 1.

**b)** Piirrä rinnalle perusvaatimuksen mukainen tulos samoille kolmelle riville. Nimeä kaksi puuttuvaa tai väärää ehtoa.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>P01 läpäisee tason, mutta kaatuu tiukkaan kestoon. P02 läpäisee molemmat vaikka on täynnä. P04 on liian vaativa. Oikeaan kolmen rivin haun tulokseen kuuluu vain P01.</p></details>

### B2.3 · Tee ensimmäinen ajo

**a)** Ennusta koko kuuden rivin vastaus. Aja testisarja ja esimerkkihaku eri ajoina ja kirjaa kummankin paluukoodi heti.

**b)** Poimi yhdestä epäonnistumisesta kokeen nimi, odotus, havainto ja tiedoston kohta. Ilman Pythonia avaa tämän työpajan esimerkkivastaus.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Lähtöversiossa 3/12 onnistuu ja 9 epäonnistuu. Ohjelma tulostaa [(&#x27;P02&#x27;, 0)] vaikka odotus on P01 ja P06. Testikomento palauttaa 1 ja ohjelma 0.</p></details>

### B2.4 · Luokittele vika

**a)** Jaa epäonnistumiset kolmeen ryhmään. Erottele valintaehdot, järjestys ja syötteen tarkistus. Kerro, voiko yksi testi koskea useita.

**b)** Kirjoita ensimmäiseksi tutkittava syy ja yksi havainto, joka voisi kumota sen. Pidä alkuperäiset testit ennallaan.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>02, 03 ja 05 liittyvät valintaan, 06 myös järjestykseen, 08–12 tarkistuksiin. Jos P01 puuttuisi myös 46 minuutilla, pelkkä rajavertailu ei riittäisi selitykseksi.</p></details>

## Palauta jaksosta

Lähtötilan tiedostolista, kahden rivin käsin tehty jäljitys ja yhden epäonnistumisen selitys. Merkitse suoritus tai simulaatio.

Merkitse portfolio.csv:hen jokaisesta työpajasta molemmat vastaukset, perustelu, lähde tai testi sekä yksi tarkistuksen jälkeinen parannus. Vastaa myös jaksotarkistukseen ja perustele valintasi.
