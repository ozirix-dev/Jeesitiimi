---
title: "Automaattinen kirjautuminen"
excerpt: "Arvioi ensin, voiko joku muu avata koneesi. Näin otat asetuksen käyttöön ja perut sen."
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, ensiapu, kuvaohje, CMD]
---

[← Windows 11 -ensiapu](/articles/windows-11-ensiapu)

**Käytä vain omalla, suojatussa paikassa olevalla koneella.** Kuka tahansa koneen käynnistävä pääsee tilillesi. Järjestelmänvalvoja voi palauttaa tallennetun salasanan. Asetus ei nopeuta itse tietokonetta. Älä käytä tätä yhteiskoneella, kannettavalla tai työpaikan laitteella.

Valitse vain yksi tapa. Käytä oman tilisi salasanaa. PIN-koodi ei kelpaa.

## Windowsin oma asetus

1. Pidä neliruutuista Windows-näppäintä pohjassa ja paina **R**.
2. Kirjoita **netplwiz** ja paina **Enter**.
3. Valitse oma käyttäjätilisi. Poista rasti kohdasta, jossa vaaditaan käyttäjänimi ja salasana.
4. Valitse **Käytä**, vahvista tilisi salasana kahdesti ja paina **OK**. Tallenna työsi ja käynnistä kone uudelleen.

Voit perua muutoksen palauttamalla rastin ja painamalla **Käytä**.

<a class="win-picture" href="/images/windows11/Roope-Netplwiz.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/Roope-Netplwiz.webp" alt="Windows-näppäin ja Käyttäjätilit-ikkunan valinnat.">Avaa kuva suurempana</a>

## Jos rastiruutu puuttuu

Tarkista **Asetukset → Tilit → Kirjautumisasetukset → Lisäasetukset**. Windows Hello -kirjautumisen vaatimus voi piilottaa ruudun. Sen poistaminen sallii myös salasanakirjautumisen. Jos asetus on lukittu tai et ole varma, jätä se ennalleen. Avaa netplwiz uudelleen, jos muutit asetusta.

<a class="win-picture" href="/images/windows11/Roope-Windows-Hello.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/Roope-Windows-Hello.webp" alt="Windows Hello -asetus ja netplwiz-ikkunan avaaminen uudelleen.">Avaa kuva suurempana</a>

## Vaihtoehtona Microsoft Autologon

Komentotiedosto lataa [Microsoftin Autologonin](https://learn.microsoft.com/en-us/sysinternals/downloads/autologon) ja tarkistaa sen allekirjoituksen. Tarvitset nettiyhteyden ja järjestelmänvalvojan oikeudet.

Tiedosto on allekirjoittamaton. [Tarkista komennot](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/Roope-Autologin.cmd) ennen käyttöä. Jos selain tai Windows varoittaa, pysähdy. Älä ohita suojausta.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/Roope-Autologin.cmd">Lataa Roope-Autologin.cmd</a>

Paina tietokoneella **Windows + E**, avaa **Lataukset** ja tarkista nimi **Roope-Autologin.cmd** ennen kaksoisnapsautusta. Jos tiedostoa ei näy, avaa selaimen latauslista näppäimillä **Ctrl + J**.

1. Hyväksy Autologonin oikeuspyyntö vain, jos julkaisija on Microsoft Corporation. Jos Windows estää suorituksen, pysähdy ja pyydä apua.
2. Lue käyttöehdot ja hyväksy ne halutessasi painamalla **Agree**.
3. Tarkista **Username** ja **Domain**. Kuvan tiedot ovat esimerkkejä. Jos et tunnista tiliä, sulje ikkuna. Anna tilin salasana vain Autologonin **Password**-kenttään. PIN-koodi ei kelpaa. Paina **Enable**.
4. Kuittaa onnistumisviesti painamalla **OK**. Tallenna työsi ja käynnistä kone uudelleen. Ohjelma ei tarkista salasanan oikeellisuutta etukäteen.

<a class="win-picture" href="/images/windows11/Roope-Autologin.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/Roope-Autologin.webp" alt="Autologon-ohjelman ikkunat ja uudelleenkäynnistys.">Avaa kuva suurempana</a>

## Miten perun Autologonin asetuksen?

Avaa komentotiedosto uudelleen ja valitse Autologonissa **Disable**. Voit ohittaa automaattikirjautumisen kerran pitämällä vaihtonäppäintä (Shift) pohjassa Windowsin kirjautumisen alkaessa.

## Jäikö ongelma?

[Valitse toinen Windows 11 -ohje](/articles/windows-11-ensiapu) tai [kerro, mikä kohta jäi epäselväksi](/contact). Mainitse ohjeen nimi ja vaihe. Jätä henkilötiedot, salasanat ja kuvakaappaukset pois.
