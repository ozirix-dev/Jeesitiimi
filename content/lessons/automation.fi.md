---
lang: fi
id: automation
slug: automaatio
title: "Ketjuta tarkistus ja pakkaus"
goal: "Estä julkaisuehdokkaan muodostuminen, jos testi epäonnistuu."
status: published
check:
  prompt: "Miksi luetaan paluukoodi heti?"
  answer: 0
  options:
    - ["Seuraava ohjelma voi vaihtaa arvon","Testituloksen pitää kuulua juuri testikomennolle."]
    - ["Jotta testi suoritetaan kahdesti","Koodin luku ei toista testiä."]
    - ["Jotta julkaisu hyväksytään","Pakkaus ja julkaisulupa ovat eri asioita."]
---

## Harjoitus

Aja alla oleva PowerShell-lohko ensin toimivalla ja sitten tarkoituksella rikotulla harjoituskopiolla. Käytä kummassakin oikeaa tiedostonimeä. Viimeinen rivi simuloi pakkausta eikä lähetä mitään verkkoon.

Kuvaa, miten siirtäisit saman ehdon CI-työnkulkuun. Nimeä testin riippuvuus ja työn tulos, jota seuraava vaihe tarvitsee.

```powershell
node --test release.test.mjs
if ($LASTEXITCODE -ne 0) { throw 'Tests failed' } else { 'PACKAGE' }
```

## Tarkista tulos

Merkkijono PACKAGE saa näkyä vain hyväksytyn ajon jälkeen. Palauta toimiva ehto. Älä muuta GitHubin työnkulkuja tätä harjoitusta varten.

<details><summary>Vertaa malliratkaisuun</summary><p>Testivaiheen pitää epäonnistua virhekoodilla. Sitä tarvitseva pakkausvaihe saa edetä vain onnistumisesta. GitHub Actionsissa työn riippuvuus voidaan ilmaista needs-kentällä.</p></details>

[Lue lisää · docs.github.com](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
