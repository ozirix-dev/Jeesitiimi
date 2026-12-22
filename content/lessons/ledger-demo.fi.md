---
lang: fi
id: ledger-demo
slug: uusi-kapasiteetti
title: "Luovuta todistettava tapahtumakäsittelijä"
goal: "Perustele tulos uudella kapasiteetilla ja eri tapahtumajärjestyksellä."
status: published
check:
  prompt: "Mikä rajaus on tärkeä luovutuksessa?"
  answer: 2
  options:
    - ["Tulos säilyy palvelimella.","Harjoituksessa ei ole palvelinta."]
    - ["Tapahtumien järjestys on yhdentekevä.","Peruutuksen ajankohta ratkaisee b:n onnistumisen."]
    - ["Uusintojen tunnistus toimii vain yhden ajon sisällä.","Eri prosesseilla ei ole yhteistä tapahtumamuistia."]
---

## Itsenäinen näyttö

Lisää check-funktioon koe neljän paikan retkelle. Aja sama seitsemän tapahtuman jono. Siirrä sitten c ennen b:n ensimmäistä yritystä ja kokeile muutettua järjestystä alkuperäisellä kolmen paikan rajalla. Tee lista kopiona.

Kirjaa kummallekin ajolle kaikki päätökset, aktiiviset varaukset ja saldo. Testaa niiden lisäksi tunnisteristiriita sekä virheellisen viestin jälkeen samaa tunnistetta käyttävä kelvollinen tapahtuma. Luovuta koodi ja toisto-ohje.

## Tarkista tulos

Mallissa on alkuperäinen kolmen paikan sopimus. Liitä omat uudet testit erikseen. Kuvaa, mitä puuttuisi, jos viestejä käsittelisi samanaikaisesti kaksi erillistä prosessia.

<details><summary>Vertaa malliratkaisuun</summary><p>Neljässä paikassa b onnistuu, a perutaan ja e ei mahdu. Vapaana on kaksi. Aikaistettu peruutus kolmella paikalla sallii myös b:n, mutta vapaana on yksi. Molemmissa aktiivinen on vain b.</p></details>
