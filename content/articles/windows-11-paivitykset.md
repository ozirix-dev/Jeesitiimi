---
title: "Windows 11 -päivityksen virhekoodin selvittäminen"
excerpt: "Etsi päivityksen virhekoodi ja kokeile vianmääritystä."
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, ensiapu, kuvaohje, CMD]
---

[← Windows 11 -ensiapu](/articles/windows-11-ensiapu)

Kirjaa ensin virhekoodi ja päivityksen KB-numero, jos ne näkyvät. CMD avaa vianmäärityksen asetukset. Jatka alla kohdasta 3. Työkalu ei nollaa päivityspalvelua tai poista välimuistia omin päin.

## Vaiheet ilman komentotiedostoa

1. Paina **Windows + I → Windows Update**. Jos Windows pyytää käynnistämään koneen uudelleen, tallenna työt ja tee se. Älä katkaise virtaa asennuksen aikana.
2. Jos virhe jatkuu, varmista [nettiyhteys](/articles/windows-11-verkkoyhteys) ja [vapaa tila](/articles/windows-11-levytila). Avaa **Asetukset → Järjestelmä → Vianmääritys**.
3. Valitse **Muut vianmääritykset → Windows Update → Suorita**. Jos valintaa ei näy, avaa Windowsin **Ohjeita**-sovellus (Get Help) ja etsi Windows Update.
4. Lue ehdotukset ja hyväksy vain ymmärtämäsi korjaukset. Palaa **Windows Update** -sivulle ja valitse **Tarkista päivitykset**.

## Mistä tiedän, miten kävi?

Katso **Päivityshistoria**. Jos sama päivitys epäonnistuu uudelleen, kerro auttajalle KB-numero, virhekoodi ja [Windows-versio](/articles/windows-11-laitetiedot). Älä yritä poistaa järjestelmäkansioita.

[Microsoftin lisäohje](https://support.microsoft.com/fi-fi/windows/experience/windows-update-troubleshooter)

## Vaihtoehtoinen komentotiedosto

Tiedosto on allekirjoittamaton. [Tarkista komennot](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/05-Paivitykset.cmd) ennen käyttöä. Jos selain tai Windows varoittaa, pysähdy. Älä ohita suojausta.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/05-Paivitykset.cmd">Lataa 05-Paivitykset.cmd</a>

Paina tietokoneella **Windows + E**, avaa **Lataukset** ja tarkista nimi **05-Paivitykset.cmd** ennen kaksoisnapsautusta. Jos tiedostoa ei näy, avaa selaimen latauslista näppäimillä **Ctrl + J**.

<a class="win-picture" href="/images/windows11/05-Paivitykset.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/05-Paivitykset.webp" alt="Windows 11 -päivityksen virhekoodin selvittäminen Vaiheet kuvina.">Avaa kuva suurempana</a>

## Jäikö ongelma?

[Valitse toinen Windows 11 -ohje](/articles/windows-11-ensiapu) tai [kerro, mikä kohta jäi epäselväksi](/contact). Mainitse ohjeen nimi ja vaihe. Jätä henkilötiedot, salasanat ja kuvakaappaukset pois.
