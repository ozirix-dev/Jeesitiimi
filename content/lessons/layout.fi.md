---
lang: fi
id: layout
slug: asettelu
title: "Korjaa kiinteä leveys"
goal: "Poista sivutason vaakavieritys ja säilytä luettava rivinpituus leveällä näytöllä."
status: published
check:
  prompt: "Millä korjaat syyn sisältöä kadottamatta?"
  answer: 0
  options:
    - ["Rajaa enimmäisleveys","Sisältö voi kutistua kapeassa ikkunassa."]
    - ["Piilota ylivuoto","Piilotettu sisältö voi jäädä lukematta."]
    - ["Pakota pienempi fontti","Se ei poista kiinteää leveyttä."]
---

## Harjoitus

Kavenna trail.html-ikkunaa. Mittaa, missä kohdassa tekstiä joutuu vierittämään sivusuunnassa. Korvaa main-elementin kiinteä 720 pikselin leveys alla olevalla säännöllä.

Lisää pitkä reitin nimi ilman välilyöntejä. Leveä sarake tarvitsee ylärajan, kapea puolestaan tilaa rivittää sisältöä.

```css
main { max-width: 42rem; margin-inline: auto; overflow-wrap: anywhere; }
```

## Tarkista tulos

Kokeile 320 ja 1280 CSS-pikselin leveyksiä. Leveällä näytöllä palsta pysyy keskellä, kapealla otsikko näkyy kokonaan. Jos sivu vielä leviää, etsi kiinteitä leveyksiä lapsielementeistä.

<details><summary>Vertaa malliratkaisuun</summary><p>Automaattinen leveys käyttää vapaan tilan. Enimmäisleveys rajoittaa pitkiä rivejä ja overflow-wrap sallii pitkän sanan katkaisun.</p></details>
