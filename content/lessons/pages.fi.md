---
lang: fi
id: pages
slug: cloudflare
title: "Julkaise Cloudflare Pagesissa"
goal: "Kytke vain harjoitusrepo ja varmista sivu julkisesta osoitteesta."
status: published
check: {"prompt":"Nimihaku onnistuu, mutta sivuston juuri palauttaa 404-virheen. Mitä tarkistat?","answer":2,"options":[["Hankin uuden verkkotunnuksen","Harjoitukseen riittää projektin oma pages.dev-osoite."],["Muutan repon julkiseksi","Julkinen sivu voi käyttää yksityistä lähderepoa. Näkyvyyttä ei tarvitse vaihtaa."],["Etsin index.html-tiedostoa julkaistun kansion juuresta","Tarkista kirjainkoko, kansio ja käytetty haara. Toimiva nimihaku ei vielä todista tiedoston löytyvän."]]}
---

## Tarkista näkyvyys

Käytä omaa harjoitustiliäsi. Cloudflare julkaisee verkkosisällön valitusta kansiosta. Käytä tässä vain harjoitusta, jonka kaikki tiedostot on tarkoitettu julkisiksi.

1. Avaa **Workers & Pages → Create application**. Valitse **Pages** ja Git-repon tuonti. Jos näkyvissä on vain Workers-polku, etsi Pages-vaihtoehto [staattisen sivun ohjeesta](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/).
2. Yhdistä GitHub ja rajaa pääsy vain tähän harjoitusrepoon. Valitse harjoitusrepo ja tuotantohaaraksi **main**.
3. Valitse kehykseksi **None**. Rakennuskomento **exit 0** riittää valmiille HTML:lle. Valitse tuloshakemistoksi repon juuri **/**, koska index.html on siellä. Älä lisää ympäristömuuttujia.
4. Tarkista projekti ja valitse **Save and Deploy**. Odota onnistunutta julkaisua. Avaa projektin ilmoittama **pages.dev**-osoite.

## Nimi ja osoite

DNS yhdistää verkkonimen sen tarvitsemiin tietoihin. Käytä tässä valmista osoitetta. Oman verkkotunnuksen liittäminen on vapaaehtoinen jatkoharjoitus erillisessä testiympäristössä.

### Kokeile nimihakua Windowsissa

Aja seuraava [DNS-kysely](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname) PowerShellissä. Kun näet esimerkin, kirjoita oma pages.dev-nimesi ilman https-alkua, polkua tai loppuviivaa. Kysely ei muuta asetuksia.

```powershell
$siteName = Read-Host "example.pages.dev"
Resolve-DnsName -Name $siteName -Type A -DnsOnly
```

Etsi vastauksesta **A** ja sitä vastaava IPv4-osoite. Osoitteita voi olla useita. Mitä jos saat IP-osoitteen mutta sivulla näkyy 404? Nimihaku onnistui. Tarkista seuraavaksi selaimen osoitepolku ja julkaistu tiedosto. Jos nimi ei löydy, vertaa kirjoitusasua projektin osoitteeseen.

## Tarkista tulos

Avaa osoite toisessa selainistunnossa. Näet oikean otsikon ilman kirjautumista.

<details><summary>Tarvitsetko vihjeen?</summary><p>Tarkista, että osoite on verkko-osoite eikä paikallinen tiedostopolku.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Jos saat 404-virheen, tarkista index.html-tiedoston kirjainkoko, kansio ja main-haara. Jos yhteys puuttuu, tarkista harjoitusrepon lupa laajentamatta sitä kaikkiin repoihin.</p></details>
