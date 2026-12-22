---
lang: fi
id: shift-demo
slug: kolmas-ryhma
title: "Lisää kolmas ryhmä ja suojaa vanha näkymä"
goal: "Luovuta kahden kielen versio, joka säilyttää aiemmat ristiriitasäännöt."
status: published
check:
  prompt: "Miksi C tarvitsee vielä uuden vahvistuksen?"
  answer: 2
  options:
    - ["Keltainen estää kaikki myöhemmät muutokset.","Ryhmän väri ei muuta sääntöä."]
    - ["Ristiriita kuluttaa versionumeron.","Numero kasvaa vain onnistuneesta kirjoituksesta."]
    - ["B ehti muuttaa vuoroa C:n viimeisen lukemisen jälkeen.","C:n versio 1 on jälleen vanhentunut."]
---

## Itsenäinen näyttö

Lisää ryhmä amber, jonka nimet ovat Keltainen ja Amber. Kirjoita ensin palvelintesti, joka hyväksyy ryhmän uusimmalla versiolla ja estää vanhan ryhmän vanhalla versiolla. Säilytä tuntemattoman red-ryhmän hylkäys. Päivitä valintalista, nimikartta ja palvelimen sallitut arvot.

Avaa tuoreella palvelimella kolme välilehteä ennen kirjoituksia. A tallentaa sinisen. B yrittää keltaista ja C vihreää. B vahvistaa ensin, sitten C yrittää aiemmin päivitetyllä tiedollaan. Kirjaa kaikki päätökset ennen uutta vahvistusta.

Pakkaa tallennettu muutos ja anna toiselle ylläpitäjälle toisto-ohje, odotukset ja havainnot. Malliratkaisussa on vain alkuperäiset kaksi ryhmää.

## Tarkista tulos

Tarkista molempien kielten nimet sekä se, että C:n toinen yritys saa uuden ristiriidan. Kerro, mikä tieto katoaa palvelun sammuessa. Liitä ZIP-tunniste ja erottelu paikallisista sekä tekemättömistä tuotantokokeista.

<details><summary>Vertaa malliratkaisuun</summary><p>Odotetut koodit ovat 200, 409, 409, 200 ja 409. B:n vahvistuksen jälkeen voimassa on amber versiolla 2. C yritti vielä versiolla 1. Vasta uusi tietoinen vahvistus saa vaihtaa ryhmän.</p></details>
