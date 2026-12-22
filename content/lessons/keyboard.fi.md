---
lang: fi
id: keyboard
slug: kohdistus
title: "Tee näppäimistökohdistus näkyväksi"
goal: "Näytä käyttäjälle, missä seuraava näppäinpainallus vaikuttaa."
status: published
check:
  prompt: "Mikä koe osoittaa paluusuunnan toimivan?"
  answer: 2
  options:
    - ["Hiiren vienti linkille","Osoittimen tila ei osoita näppäimistön toimintaa."]
    - ["Sivun päivittäminen","Päivitys ei testaa siirtymistä taaksepäin."]
    - ["Vaihto + Sarkain","Koe paljastaa, pääseekö käyttäjä takaisin edelliseen kohteeseen."]
---

## Harjoitus

Siirry linkkiin sarkaimella ennen korjausta. Lähtötiedosto piilottaa linkin reunuksen. Poista harjoituskopiosta a:focus-sääntö ja lisää alla oleva sääntö style-osaan.

Siirry linkistä kenttään ja Vaihto + Sarkain -yhdistelmällä takaisin. Aktivoi linkki Enterillä. Katso sekä kohdistus että kohde.

```css
:focus-visible { outline: 3px solid #16479b; outline-offset: 4px; }
```

## Tarkista tulos

Reunuksen pitää näkyä jokaisella pysähdyksellä ilman hiirtä. Jos se leikkautuu, tarkista elementin ympärillä oleva tila. Toista koe myös selaimen suurennuksella.

<details><summary>Vertaa malliratkaisuun</summary><p>Linkki ja syöte toimivat oletuksena näppäimistöllä. Tumma reunus vaalealla pohjalla näyttää kulloisenkin kohdan.</p></details>

[Lue lisää · www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
