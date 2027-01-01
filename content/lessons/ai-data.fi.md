---
lang: "fi"
id: "ai-data"
slug: "laskelmat"
title: "Laskut, taulukot ja käytön hinta"
goal: "Lue sarakkeet, tarkista tulokset kahdella tavalla ja suhteuta ajon hinta laatuun."
status: "published"
check: {"prompt":"Mitä varattu-sarakkeen summa mittaa?","answer":0,"options":[["Paikkavarauksia kuudessa pajassa.","Yksi henkilö voi varata useita pajoja. Yksilömäärän päättely vaatisi muuta tietoa."],["Eri ihmisiä.","Yksi ihminen voi varata useita pajoja."],["Käteismaksuja.","Varaus ei ole maksutapahtuma."]]}
---

**A5 · 4 × 60 min.** Avaa pajat.csv tekstinä tai taulukkoon pilkulla eroteltuna. Lue myös L2–L4 ja L6 tiedostosta lahteet.md sekä T5 tiedostosta tyotilanne.md. Token on mallin käsittelemä tekstiyksikkö. Sanamäärä ei kerro tarkkaa tokenkulutusta.

CSV on tekstiä, jossa yksi rivi vastaa tässä yhtä pajaa ja pilkku erottaa kentät. Sarakeotsikko kertoo, mitä luku tarkoittaa. Tarkista ennen laskemista rivimäärä, tyhjät arvot, toistuvat tunnisteet ja outo vaihteluväli.

Laske paikat ja varaukset erikseen. Jaa varausten summa paikkojen summalla, kun kysyt koko tapahtuman käyttöastetta. Eri kokoisten pajojen prosenttien tavallinen keskiarvo vastaa toiseen kysymykseen. Pyöristä lopuksi.

**Esimerkki.** Jos kolmipaikkaisessa ryhmässä on yksi varaus ja seitsemänpaikkaisessa seitsemän, käytössä on 8/10 eli 80 %. Ryhmien prosenttien keskiarvo olisi noin 66,7 %. Kummankin luvun yksikkö on syytä nimetä.

## Kokeile tätä tehtävänantoa

> Laske annetusta CSV:stä paikat, varaukset ja vapaat riveittäin ja yhteensä. Näytä kaavat ja yksiköt. Kerro, voiko luvuista päätellä eri kävijöiden määrän. Jos jokin rivi on virheellinen, nimeä virhe ja keskeytä summaus.

## Neljä työpajaa

### A5.1 · Lue rivi oikein

**a)** Piirrä taulukko, jossa on id, paikat, varattu ja vapaat. Tarkista kuusi tunnistetta ja ettei mikään varattu ylitä kapasiteettia.

**b)** Laske vapaat riveittäin. Kokeile erillisellä paperirivillä tilannetta, jossa P05:ssä lukee yhdeksän varausta. Älä muuta alkuperäistä.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>P01–P06 järjestyksessä vapaita on 3, 0, 4, 1, 4 ja 3. P05:n kuvitteellinen yhdeksäs varaus ylittää kahdeksan paikkaa, joten pyydä korjaus.</p></details>

### A5.2 · Kaksi laskureittiä

**a)** Laske ensin vapaiden summa ja sitten kapasiteettien summan ja varausten summan erotus. Vertaa.

**b)** Laske koko tapahtuman varausaste yhden desimaalin tarkkuudella. Kirjoita myös yksi virheellinen tulkinta ja sen oikaisu.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Yhteensä 54 paikkaa ja 39 varausta. Erotus on 15, joka täsmää rivisummaan. 39/54 × 100 = 72,2 %. Eri kävijöiden määrää ei tunneta.</p></details>

### A5.3 · Sopiva paja

**a)** Ratkaise L6:n molemmat kysymykset lähteiden L2–L4 ja alkuperäisen pajat.csv-taulukon avulla. Rajaa taso, kesto ja vapaat paikat erikseen.

**b)** Tee tekstinä tai pylväinä vertailu sopivien pajojen vapaista paikoista. Merkitse tarkistushetki ja selitä yksi hylkäys.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Oman laitteen voi jättää kotiin (L2). Lainalaitetta ei ole vahvistettu (L3). Yhdelle 45 minuutissa sopivat P01 ja P06 (kolme vapaata kummassakin). Kolmelle tunnissa sopii myös P03 (neljä vapaata). P02 on täynnä ja P04 edellyttää perustaitoja. Kyse on 10.4. klo 12 tilanteesta.</p></details>

### A5.4 · Mitä yksi ajo maksaa?

**a)** Käytä T5:n harjoitushintoja. Laske P:n ja Q:n pisteet, aikaero ja pistekulun suhteellinen muutos P:stä.

**b)** Valitse tapa, kun vaatimuksena on 6/6. Kerro, mitä lisäaineistoa tarvitset ennen yleistä suositusta.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>P maksaa 4 + 3,2 = 7,2 pistettä, Q maksaa 1,6 + 2,4 = 4. Q:ssa kuluu 20 sekuntia vähemmän eli 20 %. Pisteiden kulutus pienenee 44,4 %. Vain Q täyttää 6/6. Toista useilla tapauksilla.</p></details>

## Palauta jaksosta

Laskentataulukko tai paperilasku, kaksi toisistaan erilaista tarkistusta ja enintään 80 sanan vertailupäätös.

Merkitse portfolio.csv:hen jokaisesta työpajasta molemmat vastaukset, perustelu, lähde tai testi sekä yksi tarkistuksen jälkeinen parannus. Vastaa myös jaksotarkistukseen ja perustele valintasi.

[Lisätietoa OpenAI:n englanninkielisessä ohjeessa](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt)
