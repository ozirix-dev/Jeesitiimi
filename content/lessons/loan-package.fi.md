---
lang: fi
id: loan-package
slug: lainapaketin-testi
title: "Luovuta erikseen testattu paketti"
goal: "Tarkista, että purettu sovellus vastaa juuri katselmoitua Git-versiota."
status: published
check:
  prompt: "Miksi kokeilla purettua pakettia?"
  answer: 1
  options:
    - ["Pakkaus kopioi lainat palvelimelle.","Tiedosto ei sisällä suorituksen aikana tehtyjä lainoja."]
    - ["Näin käyttäjän saama tiedosto testataan omassa kansiossaan.","Työkansion muut tiedostot eivät silloin peitä puutteita."]
    - ["ZIP luo uuden Git-tallennuksen.","Pakkaus lukee jo olemassa olevan version."]
---

## Harjoitus

Pysäytä palvelin. Varmista ennen tallennusta, että **python loans.py --package** pysähtyy työversion ja HEADin eroon, kun testit jo onnistuvat. Tarkista alla olevat komennot yksitellen. Sisällytä tallennukseen vain harjoitustiedosto.

Pakkaus tarkistaa rajapinnan, lukee yhden tiedoston Git-arkistosta ja vertaa sisältöä testattuun lähteeseen rivinvaihdot yhtenäistäen. Pura syntynyt paketti erilliseen uuteen kansioon. Käynnistä purettu ohjelma ja toista kahden lampun hylkäys sekä yhden lampun onnistuminen.

```powershell
git diff -- loans.py
python loans.py --test
git add loans.py
git diff --cached -- loans.py
git commit -m "Issue tents and lamps in one transaction"
git rev-parse HEAD
python loans.py --package
```

## Tarkista tulos

Kirjaa koko Git-tunniste, ZIP-tiedoston nimi, komentojen paluukoodit ja selaimen havainnot. Dokumentoi myös, mitä käyttäjien aiemmille lainoille tapahtuisi uudelleenkäynnistyksessä. Pidä paketti paikallisena.

<details><summary>Vertaa malliratkaisuun</summary><p>Paketin nimessä ovat tunnisteen ensimmäiset 12 merkkiä. Samannimistä pakettia ei korvata. Tiedosto sisältää ohjelman, ei muistikannan tilaa. Käynnistyksessä varasto luodaan uudelleen harjoitusarvoilla.</p></details>

[Lue lisää · git-scm.com](https://git-scm.com/docs/git-archive)
