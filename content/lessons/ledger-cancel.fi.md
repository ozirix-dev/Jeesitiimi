---
lang: fi
id: ledger-cancel
slug: peruutukset
title: "Vapauta varaus vain kerran"
goal: "Käsittele peruutus ja puuttuva kohde rikkomatta saldoa."
status: published
check:
  prompt: "Mistä palautettava määrä pitää lukea?"
  answer: 0
  options:
    - ["Alkuperäisestä aktiivisesta varauksesta.","Se vastaa aiemmin tehtyä vähennystä."]
    - ["Peruutuksen omasta seats-kentästä.","Peruutussopimus ei sisällä sitä."]
    - ["Koko kapasiteetista.","Muut varaukset voivat silti olla voimassa."]
---

## Harjoitus

Korvaa TODO 3. Hae peruutuksen ref-arvolla aktiivinen varaus ja poista se samalla. Jos viitettä ei löydy, lisää unknown ja jatka seuraavaan tapahtumaan. Muuten palauta juuri alkuperäinen määrä ja lisää cancelled.

Vertaa c:tä ja d:tä. Kokeile lisäksi samaa c-viestiä uudestaan ja vertaa vastauksia. Tee muutos erilliseen testiaineistoon.

## Tarkista tulos

Toinen peruutustunnus ei saa kasvattaa paikkamäärää yli kolmen. Kirjaa, miksi alkuperäisen viestin toisto eroaa uudesta peruutusyrityksestä.

<details><summary>Vertaa malliratkaisuun</summary><p>Kutsu active.pop(row["ref"], None). c palauttaa kaksi paikkaa. d on uusi tapahtuma jo poistetulle varaukselle ja saa unknown. Uusittu c pysähtyy aiemmin retry-haaraan.</p></details>
