---
lang: fi
id: routes-scope
slug: muuttokartta
title: "Rajaa sivuston osoitemuutto"
goal: "Erota vanhat kirjanmerkit, uudet sivut ja uudelleenohjaukset toisistaan."
status: published
check:
  prompt: "Miksi säilyttää erillinen kirjanmerkkilista?"
  answer: 2
  options:
    - ["Kaikki kirjanmerkit ovat uusia sivuja.","Vanha osoite voi edellyttää ohjausta."]
    - ["Lista muuttaa DNS-tietueet.","Tarkistin ei tee verkkokutsuja."]
    - ["Säännöistä voi puuttua vanha osoite kokonaan.","Sääntöjen omat lähteet eivät kata unohtuneita linkkejä."]
---

## Harjoitus

Tallenna **routes.mjs** omaan kansioon. Lue live, bookmarks ja source. Piirrä jokaisesta kirjanmerkistä nuoli seuraavaan osoitteeseen. Jatka, kunnes päädyt sivulle, puuttuvaan kohteeseen tai samaan polkuun uudelleen.

Harjoitus mallintaa Cloudflare Pagesin staattisen _redirects-tiedoston rajattua osaa. Et tarvitse verkkoyhteyttä. Suoria ohjauksia pidemmät ketjut estävät tämän harjoituksen hyväksynnän. Tämä on projektin oma laatusääntö.

```bash
node routes.mjs
node routes.mjs --test
```

## Tarkista tulos

Aja molemmat komennot. Miksi ensimmäinen raportti näyttää virheellisesti pelkkiä OK-rivejä? Tallenna epäonnistunut testi. Kirjaa myös tunnettu vanha osoite, jolle ei ole lainkaan sääntöä.

<details><summary>Vertaa malliratkaisuun</summary><p>trace palauttaa aluksi aina OK. Polulta /guide puuttuvat sekä sääntö että valmis sivu. /walk johtaa suoraan sivulle, /lake kahden ohjauksen kautta ja /loop takaisin itseensä.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/redirects/)
