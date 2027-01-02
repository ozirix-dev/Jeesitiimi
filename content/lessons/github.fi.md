---
lang: fi
id: github
slug: github
title: "Lähetä harjoitus GitHubiin"
goal: "Tunnista sama tallennuspiste omalla koneella ja GitHubissa."
status: published
check: {"prompt":"GitHub näyttää vanhan otsikon. Miten varmistat ensin, mitä GitHubiin saapui?","answer":0,"options":[["Vertaan haaran nimeä ja uusimman commitin tunnistetta","Vertaa GitHubin main-haaraa paikalliseen main-haaraan. Paikallinen tiedosto voi olla vielä uudempi."],["Katson pelkän repon nimen","Samassa repossa voi olla monta haaraa ja versiota."],["Avaan Cloudflaren asetukset","Selvitä ensin, onko oikea muutos GitHubissa asti."]]}
---

## Luo tyhjä harjoitusrepo

Kirjaudu omalle GitHub-tilillesi. Valitse **New repository**, oma tili ja uusi nimi, esimerkiksi retkivihko-demo. Valitse **Private**. Jätä README, lisenssi ja .gitignore lisäämättä. Yksityinen repo ei tee julkaistusta sivusta yksityistä.

Luo repo ja kopioi sen HTTPS-osoite. Käytä vain omaa uutta harjoitusrepoa. Aja seuraava PowerShellissä omassa projektikansiossa. Liitä kysyttäessä osoite ilman salasanaa tai tunnistetta.

```powershell
$url = Read-Host "GitHub HTTPS URL"
git remote add origin $url
git remote -v
```

Tarkista omistaja ja nimi. Jos ne ovat oikein, lähetä main-haara ja hyväksy tarvittaessa GitHubin kirjautuminen selaimessa.

```powershell
git push -u origin main
git log -1 --oneline
```

Avaa GitHubissa **Code** ja päivitä näkymä. [GitHubin ohje](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) kuvaa paikallisen projektin lisäämisen.

## Tarkista tulos

GitHubissa näet index.html-tiedoston ja saman tallennustunnisteen alun kuin omalla koneella.

<details><summary>Tarvitsetko vihjeen?</summary><p>Tarkista GitHubin haaravalinta ja etärepon osoite.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Jos origin on jo olemassa, älä korvaa sitä sokkona. Tarkista git remote -v. Jos etärepossa on ennestään sisältöä, aloita uudella tyhjällä harjoitusrepolla. Älä pakota lähetystä.</p></details>

## GitHub Free vai Pro?

Harjoitukseen riittää GitHub Free. Jos haluat myöhemmin suojata yksityisen repon päähaaran ja vaatia katselmointeja, tutustu [GitHub Pro -vertailuun](/articles/github-pro) ja [main-haaran suojaamiseen](/articles/github-main-branch-protection).
