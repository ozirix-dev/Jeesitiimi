---
lang: "fi"
id: "codex-repair"
slug: "korjaaminen"
title: "Pienin korjaus ja koko vaikutus"
goal: "Korjaa perusohjelma vaiheittain. Osoita jokaisen muutoksen vaikutus aiemmilla ja omilla kokeilla."
status: "published"
check: {"prompt":"Mitä tehdään liian pitkälle riville, jonka varausmäärä on virheellinen?","answer":1,"options":[["Rivi poistetaan hiljaa.","Suodatin ei muuta virheriviä oikeaksi."],["Haku keskeytetään sovitulla virheellä.","Perusvaatimus edellyttää koko aineiston tarkastusta, jotta virheellinen syöte ei jää piiloon."],["Paikkamäärä korjataan automaattisesti.","Varausmäärän muuttaminen muuttaisi lähdetietoa ilman lupaa."]]}
---

**B4 · 4 × 90 min.** Lue T3 ja aiemmat koetulokset. Anna toteutuslupa vain tämän harjoituksen kopioon. Kirjaa lähtötila ennen jokaista muokkausta.

Tee yksi ymmärrettävä muutos kerrallaan. Tarkista koodin erot ja aja ensin kohdennettu koe, sitten koko joukko. Osittain parantunut tulos auttaa paikantamaan seuraavan vian. Kirjaa myös heikentyneet tulokset.

Käsittele tarkistaminen ja valitseminen erikseen. Käy läpi jokaisen rivin muoto, lukurajat ja tunniste. Vasta tarkistetusta aineistosta valitaan ehdotukset. Järjestyksen avain on ensin kesto, sitten tunniste. Palautettavassa parissa ei silti näy kestoa.

**Esimerkki.** P05 on liian pitkä 45 minuutin hakuun. Jos siinä olisi yhdeksän varausta kahdeksalle paikalle, virhe pitäisi silti havaita. Ennen tarkistusta tehty ohitus peittää sen.

Aja kohdekoe esimerkiksi näin ja toista sitten koko sarja. Tarkista, mikä muuttui.

```
python -B -m unittest -v test_valitsin.Perus.test_02_tasan_rajalla
python -B -m unittest -v
```

## Kokeile tätä tehtävänantoa

> Muuta vain valitsin.py-tiedostoa. Toteuta tässä vaiheessa kestoraja ja vaatimus vapaasta paikasta. Säilytä syöte, CSV ja kaikki testit. Aja kohdekokeet ja koko sarja. Raportoi muutos sekä vielä epäonnistuvat kokeet. Älä julkaise.

## Neljä työpajaa

### B4.1 · Korjaa valinnan rajat

**a)** Toteuta tai teetä yhden tiedoston korjaus. Tarkista itse muutos riveittäin. Aja kokeet 02, 03 ja 05.

**b)** Aja koko sarja. Vertaa B2:n lähtötilaan ja nimeä jäljellä olevat syyt. Älä ilmoita koko työtä valmiiksi.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Kesto saa olla yhtä suuri, vapaiden on oltava vähintään yksi. Kokeiden 02, 03 ja 05 pitää korjaantua. Järjestys ja tietojen kelpoisuus vaativat omat ratkaisunsa.</p></details>

### B4.2 · Estä väärä syöte

**a)** Tarkista parametrien tyypit ja rajat. Tee tunnisteiden ja numerotekstien tarkistus. Hyväksy etunollat, hylkää etumerkki ja välilyönti.

**b)** Kokeile kahdesti samaa tunnistetta ja virhettä hausta pois rajautuvalla rivillä. Tarkista myös, ettei virheviesti toista koko syötettä.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Tyypin, rajojen ja muodon on kaikkien täytyttävä. Kerää jo nähdyt tunnisteet joukkoon. Tarkista jokainen rivi ennen valintaa ja ilmoita ongelma yleisellä ValueError-viestillä.</p></details>

### B4.3 · Palauta oikea järjestys

**a)** Laske 120 minuutin tason 2 haku käsin. Anna lähtörivit käänteisessä järjestyksessä ja vertaa tulosta.

**b)** Toteuta lajittelu ja parien muodostus. Tallenna syötteestä syvä kopio ja osoita kokeella, että alkuperäinen säilyi.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Järjestys on P01, P04, P06, P03, P05. Vapaiden luvut ovat 3, 1, 3, 4, 4. Käytä erillistä järjestettyä listaa. Syötteen paikallaan lajittelu voi rikkoa säilytysehdon.</p></details>

### B4.4 · Tarkista agentin ehdotus

**a)** Vertaa omaa muutosta T3:een. Kirjoita perustelu yhden ehdotuksen hylkäämiselle ja yhden osan hyväksymiselle.

**b)** Aja kaikki alkuperäiset ja itse tekemäsi testit. Vertaa CSV:tä ja lähtötestejä alkuperäisiin. Kirjaa versio sekä tulos.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Hyväksy Y:n etenemisjärjestys, hylkää X:n testin heikennys. Pelkkä ehdotus ei riitä. Vähintään 12 alkuperäistä ja kolme omaa koetta tulee osoittaa omalla ajolla.</p></details>

## Palauta jaksosta

Kolme muutosta selityksineen, oman version testitulos, alkuperäisten tiedostojen vertailu ja yksi harkittu hylkäys.

Merkitse portfolio.csv:hen jokaisesta työpajasta molemmat vastaukset, perustelu, lähde tai testi sekä yksi tarkistuksen jälkeinen parannus. Vastaa myös jaksotarkistukseen ja perustele valintasi.
