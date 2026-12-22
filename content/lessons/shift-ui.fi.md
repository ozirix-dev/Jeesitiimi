---
lang: fi
id: shift-ui
slug: vahvistus
title: "Näytä ristiriita ja odota vahvistusta"
goal: "Erota palvelimen onnistunut testi toimivasta selainpolusta."
status: published
check:
  prompt: "Mikä todistaa käyttäjän vahvistaneen korjauksen?"
  answer: 1
  options:
    - ["Sovellus yrittää automaattisesti uudelleen.","Se voisi korvata toisen päätöksen huomaamatta."]
    - ["Seuraava POST lähtee vasta uudesta painalluksesta.","Ristiriita näkyy käyttäjälle ennen uutta kirjoitusta."]
    - ["Palvelintesti tulostaa PASS.","Testi ei käytä selaimen payload-funktiota."]
---

## Harjoitus

Käynnistä korjattu palvelin ja toista kahden välilehden koe. B saa nyt 409:n. Paina B:ssä uudelleen tallennusta. Miksi se epäonnistuu yhä, vaikka palvelintesti läpäistiin?

Pysäytä palvelu ja korjaa CLIENT-osan payload kohdassa TODO 3. Lähetä viimeksi näytetyn state-olion versio kiinteän nollan sijaan. Säilytä käyttäjän ryhmävalinta. Lue request-funktio ja etsi kohta, jossa myös 409-vastauksen tila päivitetään.

Käynnistä uudelleen. Avaa B:ssä englanninkielinen näkymä ennen ensimmäistä tallennusta. Tee A:n ja B:n koe pelkällä näppäimistöllä.

## Tarkista tulos

Ota talteen kolme POST-vastausta. Odota B:n ensimmäisen virheen jälkeen ja varmista, ettei uusi kirjoitus lähde itsestään. Varmista, että näkymässä erotetaan voimassa oleva ryhmä ja ehdotettu valinta.

<details><summary>Vertaa malliratkaisuun</summary><p>B näyttää sinisen ja version 1. Vihreä säilyy ehdotuksena. Vasta uusi painallus lähettää version 1 ja saa vihreän version 2. Verkkovirheen jälkeen näkymä pitää ladata uudelleen.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
