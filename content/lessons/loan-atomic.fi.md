---
lang: fi
id: loan-atomic
slug: tapahtumaraja
title: "Peru ensimmäinen vähennys toisen epäonnistuessa"
goal: "Toteuta lainan molemmat vähennykset ja kirjaus yhtenä tietokantatapahtumana."
status: published
check:
  prompt: "Missä Shortage käsitellään?"
  answer: 0
  options:
    - ["Tietokantalohkon ulkopuolella.","Poikkeus ehtii käynnistää peruutuksen ennen vastauksen muodostamista."]
    - ["Heti ensimmäisen vähennyksen jälkeen vahvistamalla muutos.","Silloin osittainen vähennys jää voimaan."]
    - ["Ainoastaan käyttöliittymässä.","Selain ei voi perua palvelimen tietokantatapahtumaa."]
---

## Harjoitus

Piirrä tilanne pyynnölle 2 ja 2. Telttapäivitys onnistuu. Lamppupäivitys ei muuta yhtään riviä. Kohdassa TODO 2 lähtöversio palauttaa 409:n suoraan with db -lohkon sisältä. Normaali poistuminen voi vahvistaa jo tehdyn muutoksen.

Korvaa tämä paluu Shortage-poikkeuksella. Anna sen poistua tietokantalohkosta ja käsittele se vasta ulommassa except-haarassa. Säilytä molemmat päivitykset ja lainan lisäys samassa lohkossa. Älä lisää välivahvistusta.

Aja testi. Kokeile erillisessä kopiossa myös alkuperäistä paluuta ja vertaa tuloksia.

## Tarkista tulos

Varmista erillisellä GET-pyynnöllä, että hylkäyksen jälkeen telttoja on yhä kolme. Tarkista myös onnistuneen lainan rivi ja viimeisen lampun uusi yritys. Pelkkä koodi 409 ei riitä.

<details><summary>Vertaa malliratkaisuun</summary><p>Lähtöversion normaali paluu jättää yhden teltan jäljelle. Kun Shortage poistuu tapahtumasta, aiempi vähennys peruuntuu. Lyhyt varasto on odotettu tilanne. Muunlaisia tietokantavirheitä ei pidä nimetä varastopulaksi.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
