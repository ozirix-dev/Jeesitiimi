---
lang: fi
id: board-brief
slug: toimeksianto
title: "Määritä lähtötaulun hyväksymiskoe"
goal: "Muuta portilla odottavan matkustajan tarve toistettavaksi tehtäväksi."
status: published
check:
  prompt: "Mikä koe tarvitaan porttilinkin painamisen lisäksi?"
  answer: 2
  options:
    - ["Suurenna tekstiä.","Se mittaa luettavuutta mutta ei alkutilaa."]
    - ["Vaihda otsikon väriä.","Väri ei muuta osoitteesta luettavaa tilaa."]
    - ["Avaa B:n suora osoite uudessa välilehdessä.","Näin varmistat toiminnan ilman aiempaa valintaa."]
---

## Harjoitus

Matkustaja saa viestin, jossa on suora linkki portin B lähtöihin. Hän haluaa palata samaan näkymään portin C tarkistamisen jälkeen. Tallenna **departures.html** omaan kansioon ja muokkaa kopiota. Avaa se Bravessa. Lisää osoitteen loppuun #gate=B ja lataa sivu uudelleen.

Kokeile linkkejä ja paina Run checks. Kirjaa osoite, näkyvät reitit, valittu portti ja testin ensimmäinen virhe. Pidä virhe näkyvissä, kunnes osaat selittää sen.

## Tarkista tulos

Laadi ennen korjaamista taulukko näkymille kaikki, A, B ja C. Ennakoi nimet ja aikajärjestys. Tyhjällä portilla tulee olla oma viesti.

<details><summary>Vertaa malliratkaisuun</summary><p>B:n lähdöt ovat Marsh 08.45 ja Lake 10.30. Lähtöversio näyttää kaikki neljä. Ensimmäinen automaattinen virhe koskee C:tä, koska lukija palauttaa aina kaikki portit.</p></details>
