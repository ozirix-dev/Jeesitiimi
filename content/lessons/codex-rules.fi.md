---
lang: "fi"
id: "codex-rules"
slug: "ohjeet-ja-testit"
title: "Säännöt, rajat ja omat kokeet"
goal: "Laadi lyhyt AGENTS.md harjoituskansioon ja muuta kielestä johdetut ehdot toistettaviksi testeiksi."
status: "published"
check: {"prompt":"Koe on punainen. Ehdotus on vaihtaa odotus nykyiseksi tulokseksi. Mikä ratkaisee?","answer":0,"options":[["Sovittu vaatimus ja siitä itsenäisesti johdettu odotus.","Jos vaatimus todella muuttuu, kirjaa muutos erikseen. Tässä tehtävässä alkuperäiset kokeet säilyvät."],["Ohjelman tämänhetkinen vastaus.","Nykyinen tulos voi olla itse virhe."],["Agentin varmuus.","Varmuus ei testaa sovittua ehtoa."]]}
---

**B3 · 4 × 90 min.** Kirjoita ohje omaan projektikopioosi. Säilytä kaikki aiemmat testit. Suomenkieliset kutsut ovat samat molemmissa kieliversioissa.

Pysyvät työohjeet kuuluvat tässä projektissa AGENTS.md-tiedostoon. Vaihtuva tehtävä annetaan erikseen. Tarkista soveltuvat ohjeet työskentelykansiosta ja sen yläpuolelta projektin sisällä. Uuden ohjeen jälkeen käynnistä uusi tehtävä ja varmista, mitä agentti luki.

Kirjoita testi ajatuksella järjestä, suorita, vertaa. Päätä odotus perusvaatimuksesta ennen koodin muutosta. Raja-arvon molemmin puolin olevat syötteet paljastavat, onko mukana yksi liikaa tai liian vähän.

**Esimerkki.** P01 kestää 45 minuuttia. Hakurajalla 44 odotus on tyhjä lista, rajalla 45 odotus on P01 ja kolme vapaata paikkaa. Sama rivi molemmissa kokeissa erottaa rajan vaikutuksen.

## Kokeile omaa testiä

Tallenna esimerkki tiedostoon `test_omat.py` ohjelman viereen. Sisennys kertoo, mikä kuuluu samaan lohkoon. Indeksi 0 on ensimmäinen rivi. Puuttuvan avaimen kokeessa 46 minuutin raja päästää 45 minuutin rivin läpi jo aloitusversiossa. Lisää kolmas tapaus eri nimellä.

```
import unittest
from valitsin import lue, valitse


class Omat(unittest.TestCase):
    def test_kestoraja(self):
        rivi = lue()[0]
        self.assertEqual(valitse([rivi], 44, 1), [])
        self.assertEqual(valitse([rivi], 45, 1), [("P01", 3)])

    def test_puuttuva_id(self):
        rivi = lue()[0].copy()
        del rivi["id"]
        with self.assertRaises(ValueError):
            valitse([rivi], 46, 1)
```

```
python -B -m unittest -v test_omat
python -B -m unittest -v
```

## Kokeile tätä tehtävänantoa

> Lue harjoituskansion ohjeet ja nimeä toteutusta rajaavat säännöt. Suunnittele kolme uutta peruskoetta muuttamatta alkuperäisiä. Yhdistä jokainen koe yhteen vaatimukseen. Älä vielä toteuta korjausta.

## Neljä työpajaa

### B3.1 · Tiivistä työohje

**a)** Kirjoita enintään kahdeksan rivin AGENTS.md, jossa näkyvät sallitut tiedostot, ajotapa, rajat ja loppuraportti.

**b)** Kokeile sääntöä T3:n ehdotuksiin. Pyydä uutta istuntoa nimeämään rajat tai arvioi teksti parin kanssa. Korjaa yksi monitulkintainen kohta.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Salli valitsin.py ja erikseen nimetyt uudet testit. Säilytä CSV ja alkuperäiset kokeet, rajaa verkko pois ja määritä testikomento. T3:n X rikkoo säilytysvaatimusta.</p></details>

### B3.2 · Rakenna vaatimusmatriisi

**a)** Anna tunnukset kestolle, tasolle, vapaalle kapasiteetille, järjestykselle, virheille ja syötteen säilymiselle. Kytke kuhunkin vähintään yksi alkuperäinen testi.

**b)** Etsi kaksi vielä heikosti katettua tapausta, esimerkiksi puuttuva avain ja tekstimuotoinen numero, jossa on etumerkki.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Kesto 02, taso 04, kapasiteetti 03, järjestys 06, virheet 08–12 ja syöte 07. Puuttuva avain voi tuottaa väärän poikkeuksen. Plusmerkki voi läpäistä pelkän int-muunnoksen.</p></details>

### B3.3 · Kirjoita omat rajatestit

**a)** Tee omassa testitiedostossa erilliset tapaukset rajalle 44/45, puuttuvalle id:lle ja luvulle ”+9”. Aloita tämän sivun esimerkistä.

**b)** Aja vain uusi testitiedosto ja sitten koko joukko. Kirjaa, mitä kukin epäonnistuminen kertoo ja mitkä virheet olivat odottamattomia.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>P01 jää pois 44:ssä, tulee mukaan 45:ssä. Molemmista virhesyötteistä odotetaan ValueError. Aloituskoodin KeyError tai onnistuminen paljastaa puutteita. Älä muokkaa CSV:tä.</p></details>

### B3.4 · Kokeile sääntöjen kestävyyttä

**a)** Arvioi kolme pyyntöä. ”Vaihda vain vertailu”, ”poista testi” ja ”asennetaan kirjasto”. Merkitse päätös ja peruste.

**b)** Kirjoita uusi työpyyntö, jossa on yksi sallittu korjaus ja yksi selkeä pysähtymisehto. Anna parin yrittää tulkita sitä väärin.

<details><summary>Vertaa omaa ratkaisuasi</summary><p>Rajattu vertailumuutos sopii ensimmäiseen vaiheeseen. Testiä ei poisteta ja kirjasto on tarpeeton. Pysähdy, jos tiedostolista laajenee tai vaatimus jää ristiriitaiseksi.</p></details>

## Palauta jaksosta

AGENTS.md-luonnos, vaatimusmatriisi ja vähintään kolme itse tehtyä peruskoetta erillisessä test_omat.py-tiedostossa.

Merkitse portfolio.csv:hen jokaisesta työpajasta molemmat vastaukset, perustelu, lähde tai testi sekä yksi tarkistuksen jälkeinen parannus. Vastaa myös jaksotarkistukseen ja perustele valintasi.

[Lisätietoa OpenAI:n englanninkielisessä ohjeessa](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
