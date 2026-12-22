---
lang: fi
id: contract
slug: sopimus
title: "Määritä paikkalaskurin sopimus"
goal: "Erota virheellinen pyyntö aidosti täynnä olevasta retkestä."
status: published
check:
  prompt: "Mitä viiden paikan pyyntö tarkoittaa?"
  answer: 0
  options:
    - ["Pyyntö on kelvollinen mutta tilaa ei ole","Syötteen muoto ja saatavuus ovat eri ehtoja."]
    - ["Syöte on aina virheellinen","Viisi kuuluu sallittuun lukuväliin."]
    - ["Varaus onnistui","Paikkoja on vain neljä."]
---

## Harjoitus

Lataa **seats.ts** tyhjään kansioon. Laskurin pitää hyväksyä välilyönneistä siistitty yksi numero 1–9. Saatavuus on luotettu kokonaisluku 0–9. Kelvollinen pyyntö voi ylittää saatavuuden.

Ennusta tulokset tyhjälle merkkijonolle sekä arvoille 4 ja 5 neljän paikan retkellä. Käännä ja aja lähtöversio alla olevilla komennoilla. Aja jälkimmäinen vain onnistuneen käännöksen jälkeen.

```powershell
tsc --strict --target es2022 --module none --noEmitOnError seats.ts
node seats.js
```

## Tarkista tulos

Vertaa ennustetta tulosteeseen. Tyhjä pyyntö hyväksytään virheellisesti. Tallenna havainto ennen muokkausta. Jos tsc ei löydy, käytä valmiiksi asennettua TypeScript-ympäristöä.

<details><summary>Vertaa malliratkaisuun</summary><p>Tyhjän pitää antaa invalid, neljän ok ja jäljelle nolla, viiden full. Lähtöversio muuntaa tyhjän nollaksi.</p></details>
