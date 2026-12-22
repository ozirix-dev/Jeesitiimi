---
lang: fi
id: git
slug: git
title: "Tallenna ensimmäinen versio"
goal: "Tee oma paikallinen Git-repo ja tunnista ensimmäinen tallennuspiste."
status: published
check: {"prompt":"Miten tarkistat ennen ensimmäistä committia, ettei muistio päädy mukaan?","answer":1,"options":[["git log","Historia näyttää jo tehdyt tallennukset. Ensimmäistä ei vielä ole."],["git diff --cached","Tarkista jokaisen valitun tiedoston nimi ja sisältö. Vain index.html kuuluu tähän muutokseen."],["git diff","Ilman --cached-valintaa vertaat työtiedostoja valittuun versioon."]]}
---

## Tarkista lähtöpaikka

Aja komennot VS Coden PowerShellissä omassa harjoituskansiossa. Ensimmäinen kertoo Gitin version. Toinen tarkistaa, kuuluuko kansio jo johonkin repoon.

```powershell
git --version
git rev-parse --show-toplevel
```

Uudessa kansiossa jälkimmäinen ilmoittaa **not a git repository**. Jos saat polun, pysähdy ja valitse uusi, erillinen harjoituskansio. Jos Git ei löydy, palaa asennusvaiheeseen.

## Aloita historia

Seuraavat asetukset koskevat vain harjoitusrepoa. Käytä harjoitusnimeä ja kuvitteellista osoitetta, koska tekijätiedot kuuluvat historiaan.

```powershell
git init -b main
git config --local user.name "Demo"
git config --local user.email "demo@example.invalid"
git add -- index.html
git diff --cached
```

Tarkista, että mukana on vain julkiseksi sopiva HTML-sivu. Pitkästä vertailusta pääsee pois q-näppäimellä. Jos näet muuta, älä jatka.

```powershell
git commit -m "First page"
git log -1 --oneline
```

## Tarkista tulos

Viimeisellä rivillä näkyy lyhyt tunniste ja First page. Tiedosto on yhä vain omalla koneellasi.

<details><summary>Tarvitsetko vihjeen?</summary><p>git status näyttää myös tiedostot, joita ei ole valittu tallennukseen.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Muistio saa näkyä seuraamattomana. Tarkista git ls-files -komennolla, että vain index.html kuuluu Gitin seurantaan.</p></details>
