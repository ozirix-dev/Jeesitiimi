---
lang: fi
id: reproduce
slug: toista-virhe
title: "Toista kaksi toisistaan riippumatonta vikaa"
goal: "Hanki vertailukelpoinen lähtöhavainto ennen korjausta."
status: published
check:
  prompt: "Mikä havainto osoittaa vanhan linkin vian?"
  answer: 1
  options:
    - ["Sivu ei vieri.","Lyhyt sisältö voi mahtua näkyviin kokonaan."]
    - ["Osoitteen route ei vastaa yhdenkään elementin tunnusta.","Kohde puuttuu, vaikka koko sivu näkyisi."]
    - ["Sivun oma linkki toimii.","Se käyttää eri tunnistetta."]
---

## Harjoitus

Avaa paikallinen sivu Bravessa. Lisää osoitteen loppuun #route. Selvitä kehittäjätyökalujen Elements-näkymässä, onko otsikolla vastaava id. Kokeile sivun omaa linkkiä ja kirjaa osoitteen loppu.

Syötä vuorotellen 4, 0 ja tyhjä arvo. Paina joka kerta Check ja kirjaa tulos. Lue lomakkeen käsittelijä. Erota numeroksi muuntamisen vaikutus vertailuoperaattorin vaikutuksesta.

## Tarkista tulos

Toista havainnot uudessa välilehdessä. Kirjaa selaimen versio, lähtöversion Git-tunniste ja pienin toistettava syötesarja. Lyhyt sivu ei välttämättä vieri lainkaan.

<details><summary>Vertaa malliratkaisuun</summary><p>Otsikon tunnus on path. Sisäinen linkki toimii, mutta route puuttuu. Neljä saa Full, nolla ja tyhjä Available. Tyhjä merkkijono muuntuu nollaksi.</p></details>
