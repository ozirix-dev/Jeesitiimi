---
lang: fi
id: restore-replay
slug: toista-tapahtumat
title: "Toista tapahtumat yhtenä kokonaisuutena"
goal: "Käsittelet uusintayrityksen kerran ja perut ristiriitaisen erän."
status: published
check:
  prompt: "Mitä tehdään, kun 31 tarkoittaakin toisella kerralla E:tä?"
  answer: 0
  options:
    - ["Keskeytetään ja perutaan erä.","Sama tunnus eri sisällöllä on ristiriita."]
    - ["Ohitetaan kaikki toistuvat numerot.","Tällöin ristiriita jäisi piiloon."]
    - ["Tallennetaan molemmat varaukset.","Yhdellä tapahtumalla ei saa olla kahta merkitystä."]
---

## Harjoitus

Korvaa replay-funktion pass. Luo tyhjä sanakirja ennen silmukkaa ja käsittele erä yhdessä `with db:` -lohkossa. Tallenna ensimmäinen tapahtumanumero ja sen varaustunnus sanakirjaan. Lisää varaus parametrisoidulla INSERT-lauseella. Ohita saman parin toisto. Jos samalla numerolla saapuu eri varaus, nosta ValueError ja anna virheen poistua lohkosta.

Aja testit ja tarkista tilanne virheen jälkeen. Sanakirja muistaa vain tämän erän.

```powershell
python restore.py --test
```

## Tarkista tulos

Normaali erä sisältää kolme tapahtumariviä ja lisää kaksi varausta. Ristiriitainen erä jättää jäljelle A:n ja B:n.

<details><summary>Vertaa malliratkaisuun</summary><p>Tapahtuma 31 toistuu identtisenä. Testissä test_conflict sama numero viittaa sekä C:hen että E:hen. Virhe peruu myös ensimmäisen lisäyksen. Usean ajon kattava ratkaisu vaatisi pysyvästi tallennetut tapahtumatunnukset.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
