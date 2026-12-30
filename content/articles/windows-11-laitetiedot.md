---
title: "Mikä kone ja Windows-versio minulla on?"
excerpt: "Etsi tietokoneen malli, muistin määrä ja Windowsin versio."
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, ensiapu, kuvaohje, CMD]
---

[← Windows 11 -ensiapu](/articles/windows-11-ensiapu)

CMD näyttää valmistajan, mallin, suorittimen, muistin ja Windows-tiedot. Se ei tallenna raporttia tai lähetä tietoja. Voit kirjoittaa tarvitsemasi rivit muistiin.

## Vaiheet ilman komentotiedostoa

1. Paina **Windows + I** ja valitse **Järjestelmä**.
2. Vieritä sivun loppuun ja avaa **Tietoja**.
3. Etsi **Laitteen tekniset tiedot**. Kirjaa suoritin ja asennettu RAM-muisti.
4. Etsi **Windowsin tekniset tiedot**. Kirjaa versio ja käyttöjärjestelmän koontiversio. Ne näkee myös painamalla **Windows + R**, kirjoittamalla `winver` ja painamalla Enter.

## Mistä tiedän, miten kävi?

Auttajalle riittää yleensä esimerkiksi «Windows 11, muistia 16 Gt» sekä mallin ja version tiedot. Malli voi olla valmistajan koodi, ja käytettävissä olevan muistin määrä voi erota asennetusta. Jätä laitteen nimi, tunnisteet, käyttäjänimi, sarjanumero ja tuoteavain pois. Sulje ikkuna lopuksi.

[Microsoftin lisäohje](https://support.microsoft.com/fi-fi/windows/experience/find-information-about-your-windows-device)

## Vaihtoehtoinen komentotiedosto

Tiedosto on allekirjoittamaton. [Tarkista komennot](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.0/cmd/07-Laitetiedot.cmd) ennen käyttöä. Jos selain tai Windows varoittaa, pysähdy. Älä ohita suojausta.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.0/07-Laitetiedot.cmd">Lataa 07-Laitetiedot.cmd</a>

Paina tietokoneella **Windows + E**, avaa **Lataukset** ja tarkista nimi **07-Laitetiedot.cmd** ennen kaksoisnapsautusta. Jos tiedostoa ei näy, avaa selaimen latauslista näppäimillä **Ctrl + J**.

<a class="win-picture" href="/images/windows11/07-Laitetiedot.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/07-Laitetiedot.webp" alt="Mikä kone ja Windows-versio minulla on? Vaiheet kuvina.">Avaa kuva suurempana</a>

## Jäikö ongelma?

[Valitse toinen Windows 11 -ohje](/articles/windows-11-ensiapu) tai [kerro, mikä kohta jäi epäselväksi](/contact). Mainitse ohjeen nimi ja vaihe. Jätä henkilötiedot, salasanat ja kuvakaappaukset pois.
