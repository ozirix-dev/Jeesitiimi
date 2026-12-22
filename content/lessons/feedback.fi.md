---
lang: fi
id: feedback
slug: palaute
title: "Kirjoita korjauspyyntö"
goal: "Muotoile rajattu havainto, joka auttaa tekijää toistamaan virheen ja varmistamaan korjauksen."
status: published
check:
  prompt: "Mikä vaatii korjauksen ennen hyväksyntää tässä harjoituksessa?"
  answer: 1
  options:
    - ["Pidän itse lyhyemmästä sanasta","Mieltymys ei yksin riko sovittuja ehtoja."]
    - ["Uusi linkki ei vie otsikkoon","Tämä on toistettava käyttäjään vaikuttava virhe."]
    - ["Tekijä käytti eri editoria","Editorivalinta ei tässä vaikuta käyttäjän lopputulokseen."]
---

## Palaute oikealle riville

Kohdista palaute muuttuneeseen linkkiin tiedostossa index.html. Kirjoita kolme lyhyttä virkettä. Kerro, mitä havaitsit, miten se vaikuttaa lukijaan ja miten tekijä voi varmistaa korjauksen. Pidä virheen syy erillään tekijän aikomuksista.

## Tee katselmointipäätös

GitHubissa **Comment** antaa palautetta, **Request changes** pyytää korjauksia ja **Approve** ilmaisee hyväksynnän. Korjauspyynnön vaikutus yhdistämiseen riippuu projektin säännöistä ja oikeuksista. Katso [katselmointipäätökset](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews).

Valitse päätös versiolle **a42c101**, jonka linkki osoittaa puuttuvaan kohteeseen. Erota toiminnallinen este mahdollisesta makuasiasta, kuten tekstin tyylistä.

## Tarkista palautteesi

Pystyisikö toinen henkilö korjaamaan virheen ilman lisäkysymystä? Älä lähetä harjoituskommenttia GitHubiin.

<details><summary>Vertaa malliratkaisuun</summary><p>Pyydän muutosta. Uuden linkin href on #reitti, mutta otsikon id on kohde. Lukija ei pääse otsikkoon linkistä. Palauta href arvoon #kohde, säilytä uusi teksti ja kokeile sekä linkkiä että vanhaa suoraa osoitetta.</p></details>
