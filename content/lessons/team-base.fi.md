---
lang: fi
id: team-base
slug: lahtoversio
title: "Luo yhteinen lähtöversio"
goal: "Perusta paikallinen harjoitusrepo, jonka alkutilan voit todentaa ennen haarautumista."
status: published
check:
  prompt: "Miksi ajat komennon git rev-parse --show-toplevel ennen alustusta?"
  answer: 1
  options:
    - ["Git pitää päivittää joka kerta","Versiotarkistus kertoo saatavuuden. Se ei ole harjoituksen tavoite."]
    - ["Kansio voi kuulua toiseen repoon","Myös tyhjä alikansio voi sijaita olemassa olevan projektin sisällä."]
    - ["GitHub vaatii tarkistuksen","Harjoituksessa ei käytetä GitHubia lainkaan."]
---

## Sovi tehtävä

Retken aikataulu on yhdessä rivissä. Järjestäjän mukaan uusi lähtöaika on 10.30. Opas vaihtaa lähtöportiksi B. Molemmat päätökset ovat voimassa. Tavoitteena on säilyttää kumpikin muutos ja osoittaa, mistä ne tulivat.

## Rajaa työtila

Luo Resurssienhallinnassa uusi tyhjä kansio **retki-tiimi** paikalliseen sijaintiin. Avaa siinä PowerShell. Käytä tätä kansiota koko kurssin ajan.

```powershell
Get-Location
Get-ChildItem -Force
git --version
git rev-parse --show-toplevel
```

Jatka vain, jos kansio on tyhjä, Git löytyy ja viimeinen komento ilmoittaa **not a git repository**. Jos saat polun, olet jo repossa. Valitse uusi sijainti. Tarvittaessa kertaa [työkalujen valmistelu](/kurssit/oma-verkkosivu/editori).

## Tallenna lähtörivi

Seuraavat komennot luovat harjoitustiedoston ja tekijätiedot vain tähän repoon. Pysähdy, jos komento epäonnistuu.

```powershell
git init -b main
git config --local user.name "Trail Demo"
git config --local user.email "trail@example.invalid"
Set-Content -Encoding ascii route.txt 'start=09:00 | gate=A'
git add -- route.txt
git diff --cached
```

Kun näet pelkän uuden reittirivin, tallenna se.

```powershell
git commit -m "Record original route"
git status -sb
git remote -v
git show HEAD:route.txt
```

## Tarkista tulos

Näet main-haaran ilman muutoksia, etärepojen lista on tyhjä ja rivillä on 09:00 sekä A. Jos asetukset tai ohjelmistoversio estävät tallennuksen, selvitä syy ennen jatkamista. Älä muuta koneen yleisiä asetuksia.

<details><summary>Vertaa malliratkaisuun</summary><p>Alkutilassa on yksi tallennus ja yksi seurattu tiedosto. Kirjoita muistiin git log -1 --oneline -komennon näyttämä tunniste. Molemmat haarat alkavat siitä.</p></details>
