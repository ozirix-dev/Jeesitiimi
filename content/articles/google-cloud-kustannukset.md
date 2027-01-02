---
title: "Google Cloud – palvelut ja kustannukset"
excerpt: "Valitse pilvipalvelu ja arvioi laskutus ennen käyttöönottoa."
slug: google-cloud-kustannukset
publishedAt: "2026-12-31"
status: published
author: Jeesitiimi
tags: [Cloud]
---

## Mitä palvelua tarvitsen?

| Palvelu | Käyttö | Laskutusperuste |
| --- | --- | --- |
| Cloud Shell | Kehitys | Maksuton käyttörajoissa |
| Cloud Run | API ja verkkosovellus | Pyynnöt, CPU, muisti |
| Compute Engine | Virtuaalikone | Käyttöaika, levy, verkko |
| Cloud Storage | Tiedostot | Tallennus, operaatiot, siirto |
| Cloud SQL | SQL-tietokanta | Instanssi, levy, varmistukset |
| Firebase | Sovellukset | Tuotekohtainen käyttö |
| BigQuery | Analytiikka | Kyselyt ja tallennus |
| Vertex AI / Gemini | Tekoäly | Malli ja käyttö |
| Cloud Build | Koonti | Rakennusaika |
| Cloud Workstations | Hallittu kehitys | Resurssit ja hallinta |

## Maksuton ei tarkoita rajatonta

Ehdot täyttävän uuden asiakkaan Free Trial tarjoaa 300 USD:n hyvityksen 90 päiväksi. Free Tier on erillinen kuukausittainen etu ja vaatii laskutustilin. Maksullisella tilillä ylitykset laskutetaan. Jos aloitat kokeilun tai siirryt maksulliseen tiliin 16.11.2026 tai myöhemmin, hyvitys ei kata Gemini-alustan palveluita. Hyvitys ei kata myöskään AI Studion Gemini API -kuluja eikä hallittuna rajapintana tarjottavia kumppanien generatiivisia malleja. Tarkista [Googlen voimassa olevat ehdot](https://docs.cloud.google.com/free/docs/free-cloud-features).

## Esimerkkilaskelmat

Nämä ovat laskuharjoituksia, eivät Googlen hinnasto. Jos kuvitteellinen VM maksaa 0,02 €/h, 730 tuntia maksaa 14,60 €. Jos levy maksaa 0,10 €/Gt/kk, 30 Gt maksaa 3 €. Yhteensä 17,60 € ennen verkkoa, muita palveluja ja mahdollisia veroja. Jos sovellettava ALV olisi 25,5 %, summa olisi 22,09 €. Yrityksen verokäsittely voi poiketa tästä. Pelkkä Cloud Shell -harjoitus maksaa 0 € käyttörajoissa.

## Ennen maksullista käyttöönottoa

1. Luo erillinen harjoitusprojekti ja tarkista laskutustilin tyyppi.
2. Arvioi alue, resurssit, käyttöaika, tallennus, lokit ja ulosmenevä liikenne laskurilla.
3. Aseta budjettihälytykset ja palvelukohtaiset rajat. Budjetti ei ole automaattinen kulukatto.
4. Tarkista laskutus käytön jälkeen. Pysäytä tarpeettomat resurssit; levyistä, varmistuksista ja IP-osoitteista voi jäädä maksuja. Poista vain omat tarpeettomat resurssit varmistuksen jälkeen.

Lähteet: [Free Program](https://docs.cloud.google.com/free/docs/free-cloud-features), [hinnasto](https://cloud.google.com/pricing), [laskuri](https://cloud.google.com/products/calculator). Ehdot tarkistettu 31.12.2026. [Aloita Cloud Shellistä](/articles/google-cloud-shell).
