---
lang: fi
id: reflow
slug: suurennus
title: "Testaa asettelu eri koossa"
goal: "Yhdistä kapea näyttö, tekstin kasvu ja näppäimistön käyttö samaan testiin."
status: published
check:
  prompt: "Mitä box-sizing tekee tässä?"
  answer: 2
  options:
    - ["Muuttaa otsikon tasoa","CSS ei vaihda otsikkotagia."]
    - ["Luo kentälle nimen","Nimi tulee yhdistetystä nimilapusta."]
    - ["Laskee reunat mukaan leveyteen","Syötekentän ulkomitta pysyy sille varatun tilan sisällä."]
---

## Harjoitus

Lisää vielä toinen reitti pitkällä nimellä. Käytä omaa tunnistetta ja linkkiä. Lisää alla olevat säännöt, jotta syöte käyttää ympäröivän tekstin kokoa ja nimilappu saa oman rivin kapealla näytöllä.

Kirjaa ikkunan leveys ja kokeile Bravessa 200 prosentin suurennusta. Seuraa lukujärjestystä ja merkitse ensimmäinen leikkautuva kohta.

```css
input { font: inherit; max-width: 100%; box-sizing: border-box; }
@media (max-width: 36rem) { label { display: block; } }
```

## Tarkista tulos

Testaa myös normaalikoko kapeassa ikkunassa. Löydät molemmat reitit ja voit täyttää kentän sekä palata linkkiin. Jos kenttä ylittää palstan, tarkista laatikon reunukset ja sisennykset.

<details><summary>Vertaa malliratkaisuun</summary><p>Leveys ja suurennus mittaavat eri asioita. Kirjaa molemmat erikseen ja palauta kokeen jälkeen oma tavallinen suurennuksesi.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using)
