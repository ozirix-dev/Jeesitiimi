---
title: "Onko SSD-levy kunnossa?"
excerpt: "Tarkista levyn kuntotiedot ja tunnista varoitusmerkit."
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, ensiapu, kuvaohje, CMD]
---

[← Windows 11 -ensiapu](/articles/windows-11-ensiapu)

**Jos näet kriittisen varoituksen, kopioi tärkeimmät tiedostot toiselle levylle heti.** Jos levy katoaa tai luku epäonnistuu, lopeta ylimääräiset kokeilut ja kysy apua. CMD näyttää fyysiset levyt sekä niiden ilmoittaman tilan ja mahdollisen lämpötilan.

## Vaiheet ilman komentotiedostoa

1. Paina **Windows + I → Järjestelmä → Tallennustila**.
2. Avaa tallennustilan lisäasetukset ja valitse **Levyt ja asemat** (joissakin versioissa **Levyt ja taltiot**).
3. Valitse fyysinen levy, esimerkiksi **Levy 0**. Pelkkä C-asema on levyn osa. Jos levyjä on useita, vertaa mallia ja kokoa.
4. Valitse **Ominaisuudet** ja etsi aseman kunto. Älä alusta levyä tai muuta osioita.

## Mistä tiedän, miten kävi?

**Healthy** tarkoittaa, ettei Windows ilmoita kuntovaroitusta. **Warning** tai **Unhealthy** tarkoittaa, että tiedot on turvattava. **Unknown** tai puuttuva tieto jättää kunnon avoimeksi. Käytä tarvittaessa valmistajan omaa levytyökalua.

Windowsin asetusten yksityiskohtainen kuntonäkymä koskee NVMe-levyjä. SATA- tai USB-levyllä se voi puuttua. Yksittäinen lämpötilalukema tai hyvä tila ei takaa levyn toimintaa.

[Microsoftin lisäohje](https://support.microsoft.com/fi-fi/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device)

## Vaihtoehtoinen komentotiedosto

Tiedosto on allekirjoittamaton. [Tarkista komennot](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/10-SSD.cmd) ennen käyttöä. Jos selain tai Windows varoittaa, pysähdy. Älä ohita suojausta.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/10-SSD.cmd">Lataa 10-SSD.cmd</a>

Paina tietokoneella **Windows + E**, avaa **Lataukset** ja tarkista nimi **10-SSD.cmd** ennen kaksoisnapsautusta. Jos tiedostoa ei näy, avaa selaimen latauslista näppäimillä **Ctrl + J**.

<a class="win-picture" href="/images/windows11/10-SSD.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/10-SSD.webp" alt="Onko SSD-levy kunnossa? Vaiheet kuvina.">Avaa kuva suurempana</a>

## Jäikö ongelma?

[Valitse toinen Windows 11 -ohje](/articles/windows-11-ensiapu) tai [kerro, mikä kohta jäi epäselväksi](/contact). Mainitse ohjeen nimi ja vaihe. Jätä henkilötiedot, salasanat ja kuvakaappaukset pois.
