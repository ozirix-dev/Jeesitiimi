---
lang: fi
id: api-test
slug: palvelunaytto
title: "Todista varauspalvelun sopimus"
goal: "Tuota ajettava näyttö vastauksista ja tietokannan lopputilasta."
status: published
check:
  prompt: "Mikä todistaa sekä vastaukset että tietokannan tilan saman ajon aikana?"
  answer: 0
  options:
    - ["Kutsujen tarkistukset ja taulun lopputilan luku","Näin havaitset myös virheen, joka palauttaa oikean numeron muuttamatta saldoa."]
    - ["Pelkkä 201","Vastaus ei todista tietokannan sisältöä."]
    - ["Uusi ohjelman käynnistys","Uusi prosessi aloittaa tyhjästä muistikannasta."]
---

## Itsenäinen näyttö

Korvaa alkuperäisen tiedoston lopun tulostukset omilla assert-tarkistuksillasi. Tarkista tuntematon retki ensin, sitten kaksi yritystä viimeiselle paikalle ja lopuksi kaikki taulun rivit. Aja tavallisella Pythonilla ilman optimointivalitsimia.

Muuta erillisessä kopiossa ehto free > 0 muotoon free > 1. Osoita, mikä tarkistus löytää vian. Palauta ehto ja toista koe.

## Tarkista tulos

Toimita koodi, molempien ajojen tulos ja yksi rajaus. Jos tarkistit pelkät vastaukset, lisää vielä kysely, joka paljastaa virheellisen saldon tai ylimääräisen rivin.

<details><summary>Vertaa malliratkaisuun</summary><p>Esimerkkiehdot tarkistavat vastaukset ja koko taulun. Muutettu ehto estää viimeisen paikan, jolloin ensimmäinen R1-tarkistus kaatuu. Erillisten asiakkaiden samanaikaisuus vaatii oman kokeensa.</p>

```python
assert reserve("R2") == 404
assert reserve("R1") == 201
assert reserve("R1") == 409
assert db.execute("SELECT * FROM trips").fetchall() == [("R1", 0)]
print("PASS")
```

</details>
