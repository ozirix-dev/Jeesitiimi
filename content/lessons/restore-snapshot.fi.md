---
lang: fi
id: restore-snapshot
slug: palautuspiste
title: "Valitse puhdas palautuspiste"
goal: "Valitset lähteen tapahtuma-ajan perusteella ja avaat erillisen palautuskannan."
status: published
check:
  prompt: "Miksi uudempi kopio ei kelpaa?"
  answer: 2
  options:
    - ["Siinä on liikaa rivejä.","Rivimäärä ei yksin osoita oikeaa sisältöä."]
    - ["SQLite sallii vain vanhimman kopion.","Valinta perustuu vahingon ajankohtaan."]
    - ["Viallinen tuonti ehti mukaan.","Aikaleima on vasta vahingon jälkeen."]
---

## Harjoitus

Vertaa varmuuskopioita A ja B aikajanaan. Kopion nimi ja varauksen tunnus ovat eri asioita. Valitse viimeinen virhettä edeltävä kopio ja korjaa drill-funktion ensimmäinen TODO. Seuraa, kumpi tietokantayhteys on lähde ja kumpi kohde.

Aja ohjelma uudelleen ja kirjaa snapshot-rivin tunnukset. Älä muuta SNAPSHOTS-taulukkoa tai odotettuja arvoja.

## Tarkista tulos

Varmista, että kadonnut varaus on nyt mukana. Luettele vielä puuttuvat myöhemmät varaukset. Älä hyväksy tulosta vielä.

<details><summary>Vertaa malliratkaisuun</summary><p>Kopio A kello 09.10 sisältää varaukset A ja B. Kopio B syntyi virheen jälkeen. Kutsu source.backup(target) lukee lähdettä ja täyttää erillisen kohteen. C ja D odottavat tapahtumien toistoa.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup)
