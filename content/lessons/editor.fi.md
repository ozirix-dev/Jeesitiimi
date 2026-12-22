---
lang: fi
id: editor
slug: editori
title: "Avaa kansio VS Codessa"
goal: "Varmista, että editori ja PowerShell näyttävät saman kansion."
status: published
check: {"prompt":"Editorissa on kaksi riviä. PowerShell näyttää yhden. Polku on oikea. Mitä kokeilet ensin?","answer":2,"options":[["Uusi kansio","Nykyinen kansio on oikea. Kopio vaikeuttaisi vertailua."],["Uusi Git-tallennus","Git ei näe editorissa vielä tallentamatta olevaa riviä."],["Ctrl + S ja Get-Content uudelleen","Pääte lukee levylle tallennetun version. Nyt myös toinen rivi näkyy."]]}
---

## Valmistele työkalut

Tarvitset [Visual Studio Coden](https://code.visualstudio.com/docs/setup/windows) ja myöhemmin [Git for Windowsin](https://git-scm.com/install/windows). Käytä omalle laitteellesi sallittua asennustapaa. Jos kone on hallittu, pyydä ylläpitäjältä apua ennen asennusta. Avaa VS Code asennusten jälkeen uudelleen.

1. Valitse **File → Open Folder** ja avaa oma tyhjästä luomasi harjoituskansio. Tarkista, että sivupalkissa näkyy muistio.txt. Hyväksy luottamus vain itse luomaasi ja tuntemaasi kansioon.
2. Valitse **Terminal → New Terminal** ja valitse profiiliksi PowerShell. Pääte on paikka, jossa annat tekstikomentoja.
3. Seuraavat komennot näyttävät työkansion ja sen tiedostot muuttamatta niitä.

```powershell
Get-Location
Get-ChildItem
```

Kirjoita muistioon toinen rivi editorissa. Tallenna ja lue tiedosto päätteessä.

```powershell
Get-Content .\muistio.txt
```

## Tarkista tulos

Näet saman kansion polun kuin Resurssienhallinnassa ja muistion molemmat rivit.

<details><summary>Tarvitsetko vihjeen?</summary><p>Tarkista editorin välilehden tallennusmerkki ja päätteen sijainti.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Tallenna Ctrl + S. Avaa oikea kansio uudestaan ja luo siihen uusi pääte. Vertaa Get-Location-komennon polkua ennen uutta yritystä.</p></details>
