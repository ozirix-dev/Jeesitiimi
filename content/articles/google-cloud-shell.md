---
title: "Google Cloud Shell – käyttöönotto"
excerpt: "Aloita Linux-kehitys selaimessa ilman paikallista asennusta."
slug: google-cloud-shell
publishedAt: "2026-12-31"
status: published
author: Jeesitiimi
tags: [Cloud, GitHub]
---

## Aloita selaimessa

1. Avaa [Cloud Shell](https://shell.cloud.google.com/) ja kirjaudu Google-tililläsi.
2. Odota päätteen käynnistymistä. Pelkkään Shell-harjoitukseen ei tarvitse luoda maksullista pilviresurssia.
3. Tarkista ympäristö:

```bash
pwd
echo "$HOME"
df -h "$HOME"
git --version
python3 --version
node --version
command -v gh
```

Jos jokin työkalu puuttuu, tarkista sen virallinen asennusohje. Älä suorita tuntemattomia asennusskriptejä.

## Ensimmäinen harjoitus

```bash
mkdir -p "$HOME/jeesitiimi-harjoitus"
cd "$HOME/jeesitiimi-harjoitus"
printf 'Hei Cloud Shell!\n' > hello.txt
cat hello.txt
```

Avaa editori Cloud Shellin Open Editor -painikkeella. Muokkaa harjoitustiedostoa ja tallenna. Älä käytä harjoituksessa oikeita asiakastietoja.

## GitHub

Jos gh on käytettävissä, aloita komennolla `gh auth login --hostname github.com --web`. Seuraa laitteen tunnistautumisohjetta vain GitHubin omalla sivulla. Tarkista `gh auth status`. HTTPS-kloonausta varten voit käyttää `gh auth setup-git`. Kloonaa vain repo, johon sinulla on lupa. Jos tarvitset rajatun tokenin, lue [PAT-opas](/articles/github-pat).

## Rajat ja ongelmat

Oletuskiintiö on 50 tuntia viikossa, kotihakemisto 5 Gt ja istunto enintään 12 tuntia. Passiivinen istunto voi päättyä 40 minuutissa. Kotihakemisto voidaan poistaa 120 päivän käyttämättömyyden jälkeen. Tallenna työ versionhallintaan ja erilliseen varmuuskopioon. Älä käytä Shelliä jatkuvana palvelimena. Ephemeral-tilassa tiedostot eivät säily. Jos editori ei avaudu, kokeile sen omaa ikkunaa; älä poista selaimen suojausta yleisesti.

[Lue käyttörajat](https://docs.cloud.google.com/shell/docs/quotas-limits) ja [Google Cloudin kustannukset](/articles/google-cloud-kustannukset).
