---
lang: fi
id: schema
slug: tietokannan-saannot
title: "Kokeile tietokannan rajoitteita"
goal: "Tunnista, mikä estää puuttuvan tunnuksen, kaksoiskappaleen ja negatiivisen saldon."
status: published
check:
  prompt: "Mikä estää arvon −1 tässä taulussa?"
  answer: 1
  options:
    - ["INTEGER","Myös negatiivinen luku voi olla kokonaisluku."]
    - ["CHECK(free >= 0)","Ehto arvioidaan kirjoituksen yhteydessä."]
    - ["PRIMARY KEY","Avain yksilöi retken tunnuksen."]
---

## Harjoitus

Tee erillinen kokeilukopio. Lisää esimerkki ensimmäisen commit-kutsun jälkeen. Kokeile vuorotellen arvoja ("R3", -1), ("R1", 2) ja (None, 1). Aja tiedosto alusta jokaisella kokeella.

Lue taulun määrittely. Kirjoita ennen ajoa, minkä ehdon odotat pysäyttävän lisäyksen. Anna ohjelman pysähtyä virheeseen.

```python
db.execute("INSERT INTO trips VALUES (?, ?)", ("R3", -1))
```

## Tarkista tulos

Tarkista, että kussakin ajossa näet IntegrityError-virheen eri syystä. Vaihda arvoiksi ("R3", 0) ja etsi uusi rivi lopputuloksesta.

<details><summary>Vertaa malliratkaisuun</summary><p>CHECK estää negatiivisen saldon, pääavain saman tunnuksen kahdesti ja NOT NULL puuttuvan tunnuksen. Tyhjä retki on sallittu.</p></details>
