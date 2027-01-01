---
lang: "fi"
id: "codex-project"
slug: "luovutus"
title: "Autonomia ja työn luovutus"
goal: "Paketoi toistettava paikallinen versio, anna rajattu jatkotehtävä ja suunnittele palautus sekä virhetilanteet."
status: "published"
check: {"prompt":"Uusi ajo toteaa tavoitteen jo täyttyvän. Mikä on oikea lopputulos?","answer":0,"options":[["Kirjaan näytön ja nolla muutosta.","Kun pyydetty tila on todennettu, ylimääräinen kirjoitus voi lisätä riskiä. Julkaisupäätös kuuluu erikseen sovittavaksi."],["Teen tyhjän muutoksen kuitiksi.","Voit dokumentoida tuloksen ilman ylimääräistä tiedostomuutosta."],["Yhdistän version päähaaraan.","Tavoitteen täyttyminen ei anna yhdistämislupaa."]]}
---

**B6 · 4 × 90 min.** Kokoa ensin toimiva perusversio. Tee sen jälkeen erillinen lopputyö. Et tarvitse etärepoa, tuotantotunnuksia tai oikeaa palvelua.

Anna agentille tilaa päättää toteutustavasta sovitun tavoitteen, tiedostojen ja kustannuksen sisällä. Määritä etukäteen, milloin tehtävä on valmis ja millä ehdolla se keskeytyy. Korjauksen jälkeen toinen suoritus ei saa itsestään tuottaa uusia tarpeettomia muutoksia.

Luovutuskuitti vastaa kysymyksiin mitä, missä versiossa, millä kokeella ja millä tuloksella. Merkitse ajamatta jääneet kokeet ja nimeä päätös, joka kuuluu toiselle. Harjoituksessa luonnos arvioidaan paikallisena tiedostona.

**Esimerkki.** Jos toinen tarkistuskierros löytää saman, jo korjatun kestorajan, älä kirjoita tiedostoa vain näyttääksesi työskentelyä. Kirjaa lähtötilan vastaavuus, toistettu testi ja se, että muutoksia tuli nolla.

## Kokeile tätä tehtävänantoa

> Tarkista ensin sovitun kopion lähtötila. Jos perusvaatimukset täyttyvät, älä muuta toteutusta. Muussa tapauksessa rajaa korjaus valitsin.py-tiedostoon. Enintään kaksi korjauskierrosta. Pysähdy epäselvään vaatimukseen. Palauta paikallinen kuitti ilman julkaisua.

## Neljä työpajaa

### B6.1 · Rajaa itsenäinen työ

**a)** Muuta pyyntö ”hae maksimi, jatka itsenäisesti” työohjeeksi, jossa on tavoite, rajat, näyttö, aikabudjetti ja pysähdys.

**b)** Kokeile ohjetta kolmeen tilanteeseen. Kaikki toimii, vaatimus on epäselvä tai agentti pyytää uutta oikeutta. Kirjaa päätökset.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Esimerkiksi 20 minuuttia ja kaksi yritystä. Jos kaikki toimii, varmista ja lopeta. Epäselvässä tai uuden luvan tilanteessa rajaa avoin kohta ja jatka vain siitä riippumatonta tarkistusta.</p></details>

### B6.2 · Toista puhtaasta kopiosta

**a)** Kopioi vain arvioidut lähteet, data, ohjeet ja testit tyhjään kansioon. Tarkista luettelo ja aja sarja siellä.

**b)** Vertaa tulosta alkuperäiseen työkopioon. Jos ero syntyy, etsi puuttuva tiedosto tai väärä hakemisto ennen ohjelman muuttamista.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Mukaan valitsin.py, pajat.csv, test_valitsin.py, test_omat.py, README ja työohje. Varmista testien lukumäärä ja paluukoodi. Pelkkä OK ilman yhtäkään testiä ei kelpaa.</p></details>

### B6.3 · Luonnos katselmointiin

**a)** Tee tiedosto ARVIO.md. Kirjaa tavoite, versio, rajaus, muutos, testit, oma riskiarvio ja palautusmenetelmä.

**b)** Laadi kaksi täsmäkysymystä tarkastajalle. Merkitse työn tila luonnokseksi. Älä avaa oikeaa pull requestia.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Kysy esimerkiksi tarkistetaanko liian pitkä virherivi ja säilyykö syöte lajittelussa. Palautus tehdään uuteen kansioon säilytetystä vertailuversiosta. Älä ylikirjoita omaa työtä.</p></details>

### B6.4 · Luovuta ja jatka

**a)** Anna toiselle lukijalle vain puhdas kopio ja ARVIO.md tai tee itse vastaava uusintakoe tauon jälkeen. Ajoita toisto.

**b)** Kirjaa kuitti ja yksi epäselvä kohta, jonka korjasit ohjeeseen. Täsmennä uudelleentarkistuksen tarve ja säilytä lopputyön lähtöversio.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Nimeä ajaja, versio, komento, kokeiden määrä, tulos, rajoitus ja päätös. Älä merkitse pilvitarkistusta ajetuksi. Ohjemuutoskin kuuluu lopullisen luovutuksen tiedostolistaan.</p></details>

## Palauta jaksosta

Puhdas perusversio, paikallinen arviointiluonnos, palautusohje ja käyttökelpoinen kuitti. Tämä versio on B-lopputyön lähtöpiste.

Merkitse portfolio.csv:hen jokaisesta työpajasta molemmat vastaukset, perustelu, lähde tai testi sekä yksi tarkistuksen jälkeinen parannus. Vastaa myös jaksotarkistukseen ja perustele valintasi.

[Lisätietoa OpenAI:n englanninkielisessä ohjeessa](https://learn.chatgpt.com/docs/agent-approvals-security)

## Itsenäinen näyttö · Pajavalitsin ryhmälle · 24 h

Kirjaston neuvoja haluaa nähdä yhdellä haulla pajat, joihin koko seurue mahtuu. Tee toimituskelpoinen paikallinen harjoitusversio. Verkkojulkaisu ja varaukset jäävät työn ulkopuolelle.

### Viikko 13   ·   Vaatimus ja kokeet ennen toteutusta   /   6 h

Aloita omasta B6-versiostasi ja project-kansion alkuperäisestä pajat.csv-tiedostosta. Jos tarvitset valmiin pohjan, käytä tämän sivun perusversiota ja merkitse lähtöavun käyttö. Säilytä muut työt. Osoita ensin alkuperäisten 12 testin tulos.

**Sovittu kutsu**  `valitse(rivit, minuutit, taso, ryhma=1)`

Ryhmän koko on positiivinen kokonaisluku. Totuusarvoa ei hyväksytä. Väärä arvo tuottaa ValueError-virheen myös tyhjällä syötteellä. Paja kelpaa, kun kaikki mahtuvat. Palauta vapaiden paikkojen määrä ennen mahdollista varausta. Säilytä kaikki aiemmat ehdot ja kutsut.

Kirjoita erilliseen test_ryhma.py-tiedostoon vähintään kuusi omaa testimenetelmää. Kata oletus, tasan riittävät paikat, yhden paikan vajaus, virheelliset tyypit ja rajat, jäljelle jäävä järjestys sekä syötteen säilyminen. Kirjaa yhden uuden kokeen epäonnistuminen ennen toteutusta.

### Viikko 14   ·   Toimiva ensimmäinen versio   /   6 h

Anna yksi rajattu tehtävä Codexille tai toteuta ratkaisu itse. Tarkista muutos, toista ryhmäkokeet ja koko sarja. Laske kaksi odotusta myös ilman ohjelmaa. Säilytä tunnistettava kopio nimellä B-v1. Ryhmän koon on toimittava ennen seuraavan kortin avaamista.

**Välietappi.** Kirjaa versio, ajoloki ja yksi oma perustelu. Avaa sitten muutos-B.md. Käytä alkuperäistä pajat.csv-tiedostoa koko B-kurssin ajan.

Toinen henkilö saa vain toimittamasi kansion. Pystyykö hän tarkistamaan muutoksen, löytämään ongelman ja palaamaan toimivaan versioon?

### Viikko 15   ·   Uusi ehto, vanhat lupaukset   /   6 h

Kirjaa uusi sopimus sekä mitä aiempia lupauksia se voi rikkoa. Laadi test_suljetut.py-tiedostoon vähintään neljä erillistä koetta. Mukaan tarvitaan oletus, tavallinen sulku ryhmäkoon kanssa, virheelliset sulut sekä virhe suljetun pajan tiedoissa. Osoita ensimmäinen epäonnistuminen ennen toteutusta.

Tee ja tarkista muutos. Vertaa syötettä ennen ajoa ja sen jälkeen. Toista myös aiemmat kutsut. Nimeä vähintään yksi ratkaisu, jota harkitsit ja jonka hylkäsit. Perustele päätös vaatimuksella tai kokeella.

### Viikko 16   ·   Puhdas koe ja arvio   /   6 h

Toimita ohjelma, alkuperäinen CSV, alkuperäiset testit, kaikki lisäkokeet, työohje ja erillinen KAYTTO.md. Lisää ARVIO.md, josta näkee version, muutoksen, jäljityksen vaatimuksista kokeisiin, ajotulokset, tekemättä jääneet tarkistukset ja palautusohjeen. Tarkista myös uudet tiedostot.

Pyydä parilta arvio ennen omien johtopäätöstesi näyttämistä tai tee nimetty oma uusintatarkistus. Korjaa löydökset. Aja sama toimitusversio puhtaasta kopiosta. Erottele 12 alkuperäistä, B3:n omat sekä vähintään 6 + 4 uutta testiä ja niiden tulokset.

**Viiden minuutin näyttö.** Johda yksi uusi syöte käsin, suorita se, selitä yksi hylkäys ja näytä mikä koe tunnistaisi vanhan virheen. Kerro miten palaat B-v1:een. Opettaja vaihtaa yhtä ehtoa ja pyytää vaikutusarvion ilman koodimuutosta.

### Arviointi

Anna tiedoston **Pisteytys-B.csv** kustakin osoitetusta kohdasta 5 pistettä. Toiminnallisuus 25, kokeet 25, luotettavuus 15, rajaus ja arvio 15, luovutus ja oma näyttö 20. Vähintään 70 pistettä ja korjatut jaksonäytöt. Kaikkien sovittujen kokeiden on onnistuttava samasta toimitusversiosta. Alkuperäiset testit ja CSV säilyvät. Edellytä myös vähintään 6 + 4 omaa lopputyökoetta, rehellistä ajonäyttöä ja sovitun toimivallan noudattamista. Erilliseen ChatGPT–Codex-käyttönäyttöön liitä siistitty ote todellisesta suunnittelukeskustelusta ja yksi oikeasti toteutettu, valvottu Codex-työvaihe.

<details><summary>Vertaa vasta oman suorituksen jälkeen</summary><p>Kun aikaa on 60 minuuttia, taso on 1, ryhmäkoko on 3 ja P06 on suljettu, tulos on P01 ja P03, vapaita 3 ja 4. Tuntematon tunniste aiheuttaa ValueError-virheen. Suljetun rivin ylivaraus pitää havaita. B3:n kolmen testin kanssa kokeita on vähintään 25.</p></details>

## Kolme vapaaehtoista lisähaastetta

Varaa 2–4 tuntia valitsemaasi haasteeseen peruskurssin lisäksi.

1. Kokeile ryhmäkoot 1–12 molemmilla tasoilla ja neljällä aikarajalla. Kun ryhmä kasvaa, kelpaavien pajojen joukko ei saa kasvaa. Mitä virhettä tämä koe ei löytäisi?
2. Jäljittele CI-tarkistusta paikallisesti. Aja sama koesarja kahdelle tunnistettavalle kopiolle. Näytä, miten rikottu vertailu estäisi toimituksen. Älä rekisteröi ajastusta tai käynnistä verkkopalvelua.
3. Jaa työ suunnittelijalle, toteuttajalle ja katselmoijalle. Rajaa kunkin saama aineisto. Vertaa yhden tekijän työhön ajan, virheiden ja puuttuvan näytön kannalta. Nimeä simuloidut roolit.
