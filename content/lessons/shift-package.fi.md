---
lang: fi
id: shift-package
slug: julkaisupaketti
title: "Paketoi vain testattu Git-versio"
goal: "Yhdistä lähdekoodin katselmointi, rajapintatestit ja paikallisen paketin tarkastus."
status: published
check:
  prompt: "Mikä voi läpäistä palvelintestit mutta rikkoa selaimen?"
  answer: 0
  options:
    - ["Vakioarvo payload-funktiossa.","Rajapintatesti rakentaa pyyntönsä itse."]
    - ["Epäonnistunut version tarkistus SQL:ssä.","Stale edit havaitsee virheen."]
    - ["Virheellisten syötteiden hyväksyminen.","Input contract koettelee tätä rajaa."]
---

## Harjoitus

Pysäytä harjoituspalvelu. Ennen korjausten tallentamista kokeile **python shifts.py --package**. Jos testit onnistuvat mutta työversio eroaa HEADista, pakettia ei pidä syntyä. Suorita sitten alla olevat komennot vaiheittain. Jatka vasta tarkistettuasi muutokset ja testituloksen.

Pakkaus ajaa palvelintestit, lukee yhden tiedoston Git-arkistosta ja vertaa sitä testattuun tiedostoon sallien rivinvaihtojen eron. Se ei sisällytä työkansion muita tiedostoja. Tiedostonimen loppu on Git-tunnisteen 12 ensimmäistä merkkiä.

```powershell
git diff -- shifts.py
python shifts.py --test
git add shifts.py
git diff --cached -- shifts.py
git commit -m "Reject obsolete shift versions and refresh the view"
git rev-parse HEAD
python shifts.py --package
```

## Tarkista tulos

Pura ZIP erilliseen uuteen kansioon. Aja puretun kopion testi ja kahden välilehden koe. Tallenna koko Git-tunniste sekä paketin nimi. Merkitse, mitä tarkistettiin selaimessa ja mitä automaattisesti. Älä lähetä pakettia verkkoon.

<details><summary>Vertaa malliratkaisuun</summary><p>Jos sama paketti on jo olemassa, kirjoitus pysähtyy. Vertaa aiempaa pakettia ennen jatkamista. Pelkkä PASS ei todista paketin syntymistä. Tarkista myös komennon paluukoodi ja ZIP-tiedosto.</p></details>

[Lue lisää · git-scm.com](https://git-scm.com/docs/git-archive)
