---
title: "Miksi netti ei toimi?"
excerpt: "Rajaa yhteysvika tietokoneeseen, reitittimeen tai liittymään."
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, ensiapu, kuvaohje, CMD]
---

[← Windows 11 -ensiapu](/articles/windows-11-ensiapu)

CMD tarkistaa oletusreitin, tekee nimihaun ja kokeilee TCP-yhteyttä osoitteen `www.microsoft.com` porttiin 443. Kohde näkee yhteyden tavalliseen tapaan. Testi ei muuta asetuksia. Jos netti on jo poikki, käytä ensin alla olevia vaiheita.

## Vaiheet ilman komentotiedostoa

1. Paina **Windows + A**. Tarkista, että **Wi-Fi** on päällä ja **Lentotila** pois. Jos käytät kaapelia, tarkista sen molemmat päät.
2. Varmista, että olet omassa langattomassa verkossa. Kokeile kahta tuttua verkkosivua.
3. Yhdistä puhelin samaan Wi-Fi-verkkoon. Sulje mobiilidata testin ajaksi, kokeile sivuja ja palauta mobiilidata entiseen tilaan.
4. Jos vain tietokone oireilee, avaa **Ohjeita** (Get Help) ja etsi verkon vianmääritys. Jos molemmat laitteet oireilevat, tarkista operaattorin häiriötiedote mobiilidatalla.

## Mistä tiedän, miten kävi?

Jos nimihaku epäonnistuu, kone ei saanut palvelimen osoitetta. Jos vain porttitesti epäonnistuu, syy voi olla myös palomuuri tai kohdepalvelu. Onnistuminen kertoo yhdestä yhteydestä, ei kaikkien verkkosivujen toiminnasta. Älä poista palomuuria käytöstä tai paina reitittimen Reset-painiketta.

[Microsoftin lisäohje](https://support.microsoft.com/fi-fi/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows)

## Vaihtoehtoinen komentotiedosto

Tiedosto on allekirjoittamaton. [Tarkista komennot](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.0.0/cmd/06-Verkko.cmd) ennen käyttöä. Jos selain tai Windows varoittaa, pysähdy. Älä ohita suojausta.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.0.0/06-Verkko.cmd">Lataa 06-Verkko.cmd</a>

Paina tietokoneella **Windows + E**, avaa **Lataukset** ja tarkista nimi **06-Verkko.cmd** ennen kaksoisnapsautusta. Jos tiedostoa ei näy, avaa selaimen latauslista näppäimillä **Ctrl + J**.

<a class="win-picture" href="/images/windows11/06-Verkko.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/06-Verkko.webp" alt="Miksi netti ei toimi? Vaiheet kuvina.">Avaa kuva suurempana</a>

## Jäikö ongelma?

[Valitse toinen Windows 11 -ohje](/articles/windows-11-ensiapu) tai [kerro, mikä kohta jäi epäselväksi](/contact). Mainitse ohjeen nimi ja vaihe. Jätä henkilötiedot, salasanat ja kuvakaappaukset pois.
