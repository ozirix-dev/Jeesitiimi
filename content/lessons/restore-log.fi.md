---
lang: fi
id: restore-log
slug: lue-loki
title: "Rakenna häiriön aikajana"
goal: "Erotat virheen syntymisen, havaitsemisen ja korjauksen toisistaan."
status: published
check:
  prompt: "Mikä määrittää häiriön alkuhetken tässä lokissa?"
  answer: 0
  options:
    - ["Ensimmäinen virheellinen muutos kello 09.14.","Tiedossa on jo silloin käyttäjään vaikuttava tietovirhe."]
    - ["Hälytys kello 09.16.","Havainto tuli virheen jälkeen."]
    - ["Tarkistuksen päättyminen kello 09.22.","Tämä on harjoituksen loppupiste."]
---

## Harjoitus

Lataa restore.py tyhjään kansioon ja lue tiedosto. Se rakentaa harjoituskannat muistiin eikä avaa omia tietokantatiedostojasi. Aja molemmat komennot. Etsi lokista työn numero, joka yhdistää virheellisen tuonnin ja hälytyksen.

Piirrä aikajana minuutin tarkkuudella. Merkitse viimeiset vahvistetut varaukset, kirjoitusten pysäytys ja tarkistuksen päättyminen. Ajat ovat simuloituja UTC-aikoja.

```powershell
python restore.py
python restore.py --test
```

## Tarkista tulos

Vertaa READY-ilmoitusta listaan EXPECTED. Kolme viidestä testistä epäonnistuu aluksi. Mikä tunnus puuttuu?

<details><summary>Vertaa malliratkaisuun</summary><p>Tuontityö 8 poisti varauksen B kello 09.14. Hälytys tuli kaksi minuuttia myöhemmin. Ohjelma tarjoaa silti tarkistukseen listaa A, C, D. Kirjaa vaikutus ennen korjaamista.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup)
