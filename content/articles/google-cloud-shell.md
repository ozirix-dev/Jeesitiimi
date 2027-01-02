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

Oletuskiintiö on 50 tuntia viikossa, kotihakemisto 5 Gt ja istunto enintään 12 tuntia. Passiivinen istunto voi päättyä 40 minuutissa. Cloud Shell poistaa kotihakemiston automaattisesti, jos et käytä palvelua 120 päivään. Tallenna työ versionhallintaan ja erilliseen varmuuskopioon. Älä käytä Shelliä jatkuvana palvelimena. Ephemeral-tilassa tiedostot eivät säily. Jos editori ei avaudu, kokeile sen omaa ikkunaa; älä poista selaimen suojausta yleisesti.

[Lue käyttörajat](https://docs.cloud.google.com/shell/docs/quotas-limits) ja [Google Cloudin kustannukset](/articles/google-cloud-kustannukset).

## Miksi pilvessä työskentely kannattaa?

Cloud Shell on selaimessa avattava Linux-komentopääte. Ajattele sitä lainattuna työpöytänä: komennot suoritetaan Googlen ympäristössä, eivät omalla Windows-koneellasi. Voit kokeilla Git-versionhallintaa, Pythonia ja komentorivityökaluja asentamatta niitä omaan koneeseesi.

## Turvallinen pieni tarkastus

Kokeile tiedoston tarkastamista omassa uudessa harjoituskansiossa. Komennot eivät tarvitse GitHub-tunnusta tai maksullista pilviresurssia.

```bash
(
  set -e
  mkdir -p "$HOME/jeesitiimi-harjoitukset"
  cd "$HOME/jeesitiimi-harjoitukset"
  work=$(mktemp -d tarkastus-XXXXXXXX)
  cd "$work"
  printf 'Ensimmäinen rivi\nToinen rivi\n' > esimerkki.txt
  wc -l esimerkki.txt
  sha256sum esimerkki.txt > SHA256SUMS
  sha256sum -c SHA256SUMS
)
```

Rivilaskurin pitäisi näyttää kaksi riviä. SHA-256 on tiedoston digitaalinen sormenjälki. Tarkistus ilmoittaa OK, jos tiedosto vastaa tallennettua tiivistettä. Tiiviste ei yksin todista tiedoston luotettavuutta tai alkuperää.

## Todellinen käyttökoe: Kenkuru Cloud Lab

Jeesitiimin taustalla tehdyssä kokeessa rakennettiin pilveen ohjelmistojen tarkastustyökalu. Se hakee tarkastettavan projektin lukuoikeudella, käy tekstiaineiston läpi, tarkistaa PowerShellin syntaksia suorittamatta tarkastettavia skriptejä ja tallentaa raportin. Aiemman raportin avulla voidaan tunnistaa muuttuneet tiedostot.

| Mittari | Tulos 31.12.2026 |
| --- | ---: |
| Inventoidut tiedostot | 2 803 |
| Tarkastetut tekstitiedostot | 2 789 |
| Tekstirivit | 360 174 |
| PowerShell-tiedostot | 74 |
| Havaitut PowerShell-syntaksivirheet | 0 |
| Kokonaisaika | 18,69 s |
| Laboratorion pysyvä levytila | noin 17 MiB |

Käyttökoe onnistui, mutta raportin tila oli REVIEW: automaattiset havainnot vaativat ihmisen arviointia. Tulokset koskevat yhtä projektia ja yhtä ajoa, eivät kaikkia projekteja. Levytilaluku ei sisällä pilviympäristön järjestelmää tai Docker-kuvia.

Hyöty on työnjako: ohjelma tekee toistuvan mekaanisen tarkastuksen, ihminen tai tekoäly arvioi löydökset. Oma tietokone jää vapaaksi muuhun työhön. Mahdollista tekoälyn käyttökustannusten säästöä ei vielä mitattu.

## Mitä turvallisuudesta opittiin?

- Anna tarkastustyökalulle vain tarvittavat lukuoikeudet. Älä kopioi salasanoja tai tunnisteita komentohistoriaan.
- Älä suorita tuntemattoman projektin skriptejä pelkkää tarkastusta varten.
- Aseta pitkille ajoille aikaraja ja resurssirajat. Docker voi auttaa eristämisessä, mutta ei takaa täydellistä turvallisuutta.
- Säilytä raportit ja varmuuskopiot erillään. Cloud Shell ei ole pysyvä palvelin eikä varmuuskopio yksinään.
- Tarkista pilvipalvelun hinnat ennen uusien resurssien luomista. Pelkkä Shell-harjoitus ei vaadi niitä.

Lähde: Kenkuru Cloud Labin paikallinen käyttökoe 31.12.2026, anonymisoitu mittausyhteenveto. Tämä opas ei asenna Kenkurun sisäistä tarkastustyökalua.
