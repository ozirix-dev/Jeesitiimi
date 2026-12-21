---
title: "Chrome ja paikallinen AI-malli: näin estät latauksen Windowsissa"
slug: "chrome-paikallinen-ai-malli-pois-windowsissa"
seoTitle: "Chrome Gemini Nano pois Windowsissa: estä paikallisen AI-mallin lataus"
excerpt: "Chrome voi käyttää paikallisia AI-malleja joissakin ominaisuuksissa. Näin asetat Windowsissa Chrome-policyn, jolla estät mallin automaattisen latauksen ja tarkistat tilanteen."
publishedAt: "2026-05-06"
status: "published"
tags:
  - "Chrome"
  - "Selain"
  - "Tietosuoja"
  - "Windows"
author: "Jeesitiimi"
featured: false
---

Chromessa on on-device AI -ominaisuuksia, joita varten selain voi ladata paikallisen mallin koneelle. Moni käyttäjä ei halua erillistä AI-mallia omalle koneelle automaattisesti, varsinkin jos ei tiedä mihin sitä käytetään.

**Edistynyt ohje.** Käytä vain omalla, hallinnoimallasi koneella. [Nykyisen käytäntökuvauksen](https://chromium.googlesource.com/chromium/src/+/HEAD/components/policy/resources/templates/policy_definitions/GenerativeAI/GenAILocalFoundationalModelSettings.yaml) mukaan arvo 1 keskeyttää lataukset ja poistaa käytännön piirissä olevat paikalliset mallit levyltä. Jos tarvitset niitä, älä jatka.

Tämä ei ole tavallinen selainasetus. Asetus tallennetaan Windowsin rekisteriin Chrome Enterprise -policynä. Sen saa pois myöhemmin.

Ohje ei poista Chromea, tyhjennä selaushistoriaa, poista salasanoja tai poista Google-tiliä. Se ei myöskään välttämättä poista Google AI Modea, Geminiä, Google-haun AI-toimintoja tai Google-tiliin liittyviä AI-ominaisuuksia.

Tässä ohjeessa käsitellään paikallisen GenAI-mallin latausta ja käyttöä Chromessa.

## Mitä tällä asetuksella tehdään?

Chrome policy -asetus `GenAILocalFoundationalModelSettings = 1` tarkoittaa, että Chromea käsketään olemaan lataamatta paikallista GenAI-mallia.

Asetus näkyy Chromessa osoitteessa `chrome://policy/`. Tämä osoite kirjoitetaan Chromen yläreunan osoiteriville, samaan paikkaan johon normaalisti kirjoitetaan verkkosivun osoite.

Kun arvo näkyy siellä OK-tilassa, Chrome on lukenut asetuksen.

Tämä on hallinta-asetus, ei piilotettu rekisterikikka. Windowsissa Chrome policy voidaan tallentaa rekisteripolkuun, jota Chrome lukee käynnissä ollessaan.

## Ennen kuin aloitat

Sulje tärkeät työt ennen muutoksia. Käytä ohjetta vain omaan koneeseen tai koneeseen, jonka ylläpidosta vastaat.

Jos kone on yrityksen, koulun tai työnantajan hallinnassa, älä muuta asetuksia omin päin. Kysy ensin ylläpidolta.

Älä poista Chrome-profiilin tiedostoja sokkona. Älä poista koko `User Data` -kansiota, `Default`-profiilia tai `Local State` -tiedostoa.

## Vaihe 1: avaa PowerShell järjestelmänvalvojana

Paina Windows-näppäintä ja kirjoita `PowerShell` tai `Terminal`.

Valitse **Suorita järjestelmänvalvojana** ja hyväksy Windowsin kysymys.

Jos ikkuna ei aukea järjestelmänvalvojana, komento ei voi kirjoittaa `HKLM`-polkuun. Silloin asetus ei tallennu koneen laajuiseksi policyksi.

## Vaihe 2: kopioi ja aja tämä komento

Tämä komento luo uuden asetuksen ja näyttää arvon. Jos arvo on jo määritetty, pysähdy. Varmista alkuperäisen asetuksen tarkoitus ennen muuta toimintaa.

```powershell
$policyPath = "HKLM:\SOFTWARE\Policies\Google\Chrome"

if (!(Test-Path -LiteralPath $policyPath)) {
    New-Item -Path $policyPath -ErrorAction Stop | Out-Null
}

New-ItemProperty `
  -Path $policyPath `
  -Name "GenAILocalFoundationalModelSettings" `
  -PropertyType DWord `
  -Value 1 `
  -ErrorAction Stop | Out-Null

Get-ItemProperty `
  -Path $policyPath `
  -Name "GenAILocalFoundationalModelSettings" |
Select-Object GenAILocalFoundationalModelSettings
```

Jos tuloksessa näkyy `GenAILocalFoundationalModelSettings` ja arvona `1`, asetus meni rekisteriin.

Jos saat käyttöoikeusvirheen, PowerShell ei todennäköisesti ole auki järjestelmänvalvojana.

## Vaihe 3: tarkista Chromesta, että asetus on voimassa

Avaa Chrome. Tämä vaihe tehdään Chromessa, ei PowerShellissä.

Kirjoita tämä osoite Chromen yläreunan osoiteriville. Älä kirjoita sitä PowerShelliin tai Googlen hakukenttään.

```text
chrome://policy/
```

Paina Enter ja valitse **Reload policies**.

Jos Chrome tekee Google-haun eikä avaa policy-sivua, klikkaa selaimen yläreunan osoiteriviä uudelleen, liitä koko osoite `chrome://policy/` ja paina Enter.

Etsi rivi `GenAILocalFoundationalModelSettings`. Tarkista, että `Policy value` on `1` ja `Status` on `OK`.

Jos rivillä näkyy `Source` arvolla `Platform`, `Applies to` arvolla `Machine`, `Level` arvolla `Mandatory` ja `Status` arvolla `OK`, asetus on aktiivinen koneen tasolla.

![Chrome policy -sivu, jossa GenAILocalFoundationalModelSettings näkyy arvolla 1 ja tilalla OK](/images/chrome-policy-genai-settings-ok.png)

Chrome voi tämän jälkeen näyttää tekstin **Managed by your organization**. Se voi näkyä myös kotikoneella, koska Chrome näkee paikallisen policy-asetuksen. Se ei yksin tarkoita, että joku ulkopuolinen hallitsee konetta.

## Vaihe 4: tarkista löytyykö mallikansiota jo koneelta

Seuraava komento vain etsii mahdollista mallikansiota. Se ei poista mitään.

```powershell
$chromeUserData = Join-Path $env:LOCALAPPDATA "Google\Chrome\User Data"

Get-ChildItem `
  -Path $chromeUserData `
  -Recurse `
  -Directory `
  -Filter "OptGuideOnDeviceModel" `
  -ErrorAction SilentlyContinue |
ForEach-Object {
    $size = (
        Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue |
        Measure-Object Length -Sum
    ).Sum

    [pscustomobject]@{
        Path   = $_.FullName
        SizeGB = [math]::Round($size / 1GB, 2)
    }
} | Format-Table -AutoSize
```

Jos komento ei tulosta mitään, `OptGuideOnDeviceModel`-kansiota ei löytynyt. Se on yleensä hyvä tulos eikä virhe.

Jos tuloksessa näkyy kansio ja koko gigatavuina, paikallinen mallikansio voi olla jo koneella.

## Jos kansio löytyy

Älä poista mitään kiireessä.

Sulje Chrome kokonaan. Tarkista, että polku päättyy täsmälleen nimeen `OptGuideOnDeviceModel`.

Älä poista koko Chrome `User Data` -kansiota. Älä poista `Default`-profiilia. Älä poista `Local State` -tiedostoa.

Älä poista mallikansiota käsin. Tarkista käytännön tila ja käytössä oleva selainversio.

Jos et ole varma polusta, pysähdy tähän. Väärän Chrome-kansion poistaminen voi hävittää selaimen asetuksia tai profiilitietoja.

## Miten asetuksen saa pois myöhemmin?

Poista arvo vain, jos loit sen itse tätä ohjetta käyttäen eikä asetusta ole sittemmin muutettu tai otettu hallintaan. Avaa silloin PowerShell järjestelmänvalvojana ja suorita seuraava komento.

```powershell
Remove-ItemProperty `
  -Path "HKLM:\SOFTWARE\Policies\Google\Chrome" `
  -Name "GenAILocalFoundationalModelSettings" `
  -ErrorAction SilentlyContinue
```

Tämä poistaa vain kyseisen policy-arvon.

Käynnistä Chrome uudelleen ja tarkista Chromen osoiteriviltä `chrome://policy/`. Jos arvo ei enää näy, paikallinen asetus on poistettu. Chrome voi silloin jälleen noudattaa Googlen oletuksia tai muita hallinta-asetuksia.

## Mitä tämä ei tee?

Tämä ohje:

- ei poista Chromea
- ei poista Google-tiliä
- ei tyhjennä selaimen salasanoja
- ei poista kaikkia Chrome AI -ominaisuuksia
- ei estä Google-hakua tai verkkopalveluita
- ei ole yleinen tietosuojaratkaisu kaikkeen selaamiseen
- ei korvaa selaimen tavallisia tietosuoja-asetuksia

## Milloin kannattaa pyytää apua?

Pyydä apua, jos et tiedä onko kone työnantajan tai koulun hallinnassa, et saa PowerShelliä avattua järjestelmänvalvojana tai `chrome://policy/` näyttää virheen.

Pyydä apua myös, jos löydät useita Chrome-profiileja etkä tiedä mitä voi poistaa, tai jos pelkäät poistavasi väärän kansion.

Tärkein merkki onnistumisesta on Chromen `chrome://policy/`-sivun rivi, jossa `GenAILocalFoundationalModelSettings` näkyy arvolla `1` ja status on `OK`.

Jos `OptGuideOnDeviceModel`-kansiota ei löydy tarkistuksessa, koneella ei näytä olevan tätä paikallista mallikansiota siivottavana.

## Lisätietoa

- [Google: Set Chrome policies for users or browsers](https://support.google.com/chrome/a/answer/2657289)
- [Google: View a device's current Chrome policies](https://support.google.com/chrome/a/answer/9024365)
- [Google: Manage Chrome policies with Windows registry](https://support.google.com/chrome/a/answer/9131254)
- [Chrome for Developers: Built-in AI](https://developer.chrome.com/docs/ai/built-in)
- [Chromium policy definition: GenAILocalFoundationalModelSettings](https://chromium.googlesource.com/chromium/src/+/HEAD/components/policy/resources/templates/policy_definitions/GenerativeAI/GenAILocalFoundationalModelSettings.yaml)
