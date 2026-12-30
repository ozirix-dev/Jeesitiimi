---
title: "Windowsin järjestelmätiedostojen korjaus"
excerpt: "Tarkista Windowsin tiedostot DISM- ja SFC-työkaluilla."
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, ensiapu, kuvaohje, CMD]
---

[← Windows 11 -ensiapu](/articles/windows-11-ensiapu)

Käytä tätä, jos Windowsin omat toiminnot kaatuilevat tai tiedostoja epäillään vioittuneiksi. **Varmuuskopioi tärkeät tiedostot, tallenna työt, liitä laturi ja varmista verkkoyhteys.** Jos levy varoittaa viasta, lopeta ja katso [levyohje](/articles/windows-11-ssd). Asenna saatavilla olevat Windows-päivitykset ja käynnistä kone ensin uudelleen, jos mahdollista.

CMD kysyy **K** (korjaa) tai **E** (poistu). Se voi pyytää järjestelmänvalvojan lupaa kahdesti. Hyväksy vain itse käynnistämäsi Windowsin työkalut. Ensimmäinen korjaa Windowsin korjaustiedostoja, toinen tarkistaa järjestelmätiedostot. Odota rauhassa ja lue toisen ikkunan tulos ennen näppäimen painamista.

## Vaiheet ilman komentotiedostoa

1. Paina Windows-näppäintä ja kirjoita **cmd**. Valitse **Komentokehote → Suorita järjestelmänvalvojana**. Jos oikeuksia ei ole, pyydä apua.
2. Kirjoita ensimmäinen komento ja paina Enter.

   ```bat
   DISM.exe /Online /Cleanup-Image /RestoreHealth
   ```

3. Odota onnistumisilmoitusta. Jos Windows pyytää uudelleenkäynnistystä, käynnistä kone uudelleen ja aloita alusta. Jos tulee virhe, kirjaa koodi ja pysähdy.
4. Kun ensimmäinen vaihe onnistui, kirjoita seuraava komento ja paina Enter.

   ```bat
   sfc.exe /scannow
   ```

## Mistä tiedän, miten kävi?

Odota tarkistuksen loppuun. Jos rikkomuksia ei löytynyt, tarkistus on valmis. Jos tiedostoja korjattiin, käynnistä kone uudelleen ja kokeile ongelmakohtaa. Jos kaikkia tiedostoja ei voitu korjata, ota ilmoitus talteen ja pyydä apua. Pelkkä 100 % ei kerro tulosta. Korjaukselle ei ole suoraa kumouspainiketta.

[Microsoftin lisäohje](https://support.microsoft.com/fi-fi/windows/experience/backup-recovery/using-system-file-checker-in-windows)

## Vaihtoehtoinen komentotiedosto

Tiedosto on allekirjoittamaton. [Tarkista komennot](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.0.0/cmd/04-Korjaus.cmd) ennen käyttöä. Jos selain tai Windows varoittaa, pysähdy. Älä ohita suojausta.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.0.0/04-Korjaus.cmd">Lataa 04-Korjaus.cmd</a>

Paina tietokoneella **Windows + E**, avaa **Lataukset** ja tarkista nimi **04-Korjaus.cmd** ennen kaksoisnapsautusta. Jos tiedostoa ei näy, avaa selaimen latauslista näppäimillä **Ctrl + J**.

<a class="win-picture" href="/images/windows11/04-Korjaus.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/04-Korjaus.webp" alt="Windowsin järjestelmätiedostojen korjaus Vaiheet kuvina.">Avaa kuva suurempana</a>

## Jäikö ongelma?

[Valitse toinen Windows 11 -ohje](/articles/windows-11-ensiapu) tai [kerro, mikä kohta jäi epäselväksi](/contact). Mainitse ohjeen nimi ja vaihe. Jätä henkilötiedot, salasanat ja kuvakaappaukset pois.
