---
title: "Miten luon palautuspisteen?"
excerpt: "Tee palautuspiste ennen ajurin tai ohjelman asentamista."
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, ensiapu, kuvaohje, CMD]
---

[← Windows 11 -ensiapu](/articles/windows-11-ensiapu)

CMD avaa järjestelmän suojausikkunan. **Piste syntyy vasta, kun valitset Luo ja saat vahvistuksen.** Järjestelmänvalvojan oikeuksia voidaan tarvita. Kopioi omat tiedostot erikseen talteen.

## Vaiheet ilman komentotiedostoa

1. Paina Windows-näppäintä, kirjoita **Luo palautuspiste** ja avaa hakutulos.
2. Valitse **Järjestelmän suojaus** -välilehdeltä Windows-asema, yleensä **C:**. Jos suojaus on pois käytöstä, valitse **Määritä → Ota järjestelmän suojaus käyttöön**, tarkista tilavaraus ja paina **Käytä → OK**. Jos asetus on lukittu, pyydä apua.
3. Paina **Luo** ja kirjoita nimeksi esimerkiksi **Ennen tulostimen asennusta**.
4. Paina uudelleen **Luo**. Odota, kunnes Windows kertoo pisteen luonnin onnistuneen.

## Mistä tiedän, miten kävi?

Vasta onnistumisilmoituksen jälkeen voit jatkaa suunniteltua muutosta. Jos saat virheen, kirjaa se muistiin. **Järjestelmän palauttaminen** käynnistää eri toiminnon, jota ei tarvita pisteen luomiseen. Älä poista vanhoja palautuspisteitä testiksi.

[Microsoftin lisäohje](https://support.microsoft.com/fi-fi/windows/experience/backup-recovery/system-protection)

## Vaihtoehtoinen komentotiedosto

Tiedosto on allekirjoittamaton. [Tarkista komennot](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.0/cmd/09-Palautuspiste.cmd) ennen käyttöä. Jos selain tai Windows varoittaa, pysähdy. Älä ohita suojausta.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.0/09-Palautuspiste.cmd">Lataa 09-Palautuspiste.cmd</a>

Paina tietokoneella **Windows + E**, avaa **Lataukset** ja tarkista nimi **09-Palautuspiste.cmd** ennen kaksoisnapsautusta. Jos tiedostoa ei näy, avaa selaimen latauslista näppäimillä **Ctrl + J**.

<a class="win-picture" href="/images/windows11/09-Palautuspiste.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/09-Palautuspiste.webp" alt="Miten luon palautuspisteen? Vaiheet kuvina.">Avaa kuva suurempana</a>

## Jäikö ongelma?

[Valitse toinen Windows 11 -ohje](/articles/windows-11-ensiapu) tai [kerro, mikä kohta jäi epäselväksi](/contact). Mainitse ohjeen nimi ja vaihe. Jätä henkilötiedot, salasanat ja kuvakaappaukset pois.
