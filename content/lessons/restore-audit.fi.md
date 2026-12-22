---
lang: fi
id: restore-audit
slug: eheys
title: "Tarkista myös varausten tunnukset"
goal: "Tunnistat tilanteen, jossa ehjä tietokanta sisältää väärät rivit."
status: published
check:
  prompt: "Voiko integrity_check palauttaa ok, jos B puuttuu?"
  answer: 1
  options:
    - ["Ei, tarkistus tuntee lokin.","SQLite ei tunne harjoituksen ulkoista tapahtumalokia."]
    - ["Kyllä, rakenne voi silti olla ehjä.","Puuttuva varaus paljastuu vertaamalla sovittuihin tietoihin."]
    - ["Vain jos rivejä on nolla.","Ongelma voi esiintyä millä tahansa rivimäärällä."]
---

## Harjoitus

Lue audit-funktion PRAGMA-kysely. Se tutkii tietokannan rakennetta. Lisää toiseen TODO-kohtaan vaatimus, että järjestetty tunnuslista ids(db) vastaa täsmälleen odotettua listaa.

Aja testit. Tarkastele test_wrong_rows-tapausta. Sen kaksi listaa ovat yhtä pitkät. Kirjoita muistiin todelliset ja odotetut tunnukset.

```powershell
python restore.py --test
python restore.py
```

## Tarkista tulos

Väärät rivit hylätään. Ennen tapahtumien toistoa koko harjoituksen pitää nyt pysähtyä tulokseen STOP final.

<details><summary>Vertaa malliratkaisuun</summary><p>Ehto on ok and ids(db) == expected. Vertailussa A, C, D poikkeaa listasta A, B, C. Rakenteen tarkistus ja liiketoiminnan sääntö on täytettävä yhdessä.</p></details>

[Lue lisää · www.sqlite.org](https://www.sqlite.org/pragma.html#pragma_integrity_check)
