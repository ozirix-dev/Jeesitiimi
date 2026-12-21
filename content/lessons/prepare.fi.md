---
lang: fi
id: prepare
slug: lahtotilanne
title: "Valitse julkaistava sivu"
goal: "Aloita suoraan esimerkillä tai jatka omalla paikallisella harjoituksella."
status: published
---

## Mitä tarvitset

Tarvitset Gitin, tekstieditorin, selaimen ja oikeuden käyttää GitHubia ja Cloudflarea. Harjoittele erillisessä projektissa. Sivusto ja sen esikatselut voivat olla kaikkien luettavissa. Maksullisia valintoja ei tarvita. Jos et voi julkaista, voit tehdä paikallisen vaiheen ja palata tähän myöhemmin.

## Aloitan suoraan

Asenna tarvittaessa [Git](https://git-scm.com/install/windows) ja [VS Code](https://code.visualstudio.com/docs/setup/windows). Avaa uusi tyhjä kansio VS Codessa. Luo **index.html**, tallenna alla oleva sisältö ja avaa tiedosto selaimessa.

```html
<!doctype html>
<html lang="fi">
<meta charset="utf-8">
<title>Retkivihko</title>
<h1>Retkivihko</h1>
<p>Polku alkaa sillalta.</p>
</html>
```

Avaa PowerShell kansiossa. Tarkista **git rev-parse --show-toplevel**. Jatka alla olevilla komennoilla vain jos Git ilmoittaa, ettei kansio ole repossa. Ne tallentavat pelkän harjoitussivun paikallisesti.

```powershell
git init -b main
git config --local user.name "Demo"
git config --local user.email "demo@example.invalid"
git add -- index.html
git commit -m "First page"
```

## Jatkan omalla sivulla

Ohita alustus, jos teit jo paikallisen kurssin. Tee seuraava tarkistus kummassakin tapauksessa.

```powershell
git status -sb
git remote -v
git log --all --stat
git ls-files
```

Tarkista myös aiemmat versiot ja tekijätiedot komennolla **git log --all -p**. Poistu q-näppäimellä. Jos historiasta löytyy yksityistä aineistoa, käytössä on jo etärepo tai et ole varma sisällöstä, aloita erillisellä puhtaalla esimerkillä.

## Tarkista tulos

Olet main-haarassa, etärepoja ei ole ja index.html on tallennettu Gitissä. Tiedät, mikä tulee julkiseksi.

<details><summary>Tarvitsetko vihjeen?</summary><p>Paikalliset tiedostot ja Gitissä olevat tiedostot eivät välttämättä ole samat.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Vertaa git ls-files -listausta ja kansiota. Älä lisää muita tiedostoja varmuuden vuoksi. Poistettu tiedosto voi yhä olla historiassa.</p></details>
