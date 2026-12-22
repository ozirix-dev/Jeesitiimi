---
lang: fi
id: ledger-input
slug: muototarkistus
title: "Rajaa hyväksytyt JSON-tapahtumat"
goal: "Tunnista virheellinen tieto ennen kuin se vaikuttaa tunnisteisiin."
status: published
check:
  prompt: "Miksi kenttäarvo true on oma testinsä?"
  answer: 0
  options:
    - ["Pythonin bool on int-tyypin aliluokka.","Pelkkä isinstance-tarkistus voi hyväksyä totuusarvon."]
    - ["Kaikki JSON-luvut ovat tekstiä.","JSON voi sisältää erillisiä luku- ja totuusarvoja."]
    - ["True tarkoittaa kahta paikkaa.","Sopimus ei salli totuusarvoja lainkaan."]
---

## Harjoitus

Korjaa valid kohdassa TODO 1. Hyväksy vain sanakirja, jonka id läpäisee valmiin token-tarkistuksen. Varaus sisältää täsmälleen kentät id, op ja seats. Peruutus sisältää täsmälleen kentät id, op ja ref. Tarkista myös viite token-funktiolla.

Vaadi positiivinen kokonaisluku. JSON-arvo true muuttuu Pythonissa totuusarvoksi, joten käytä täsmällistä tyyppitarkistusta. Virheellinen rivi antaa invalid eikä varaa tunnusta. Oleta tässä, että itse JSON on jäsentynyt onnistuneesti.

```python
assert valid({"id": "x", "op": "book", "seats": 1})
assert not valid({"id": "x", "op": "book", "seats": True})
assert not valid({"id": "y", "op": "cancel", "ref": ""})
```

## Tarkista tulos

Lisää esimerkkikokeet ennen pääohjelmaa ja aja tiedosto. SAMPLE voi edelleen epäonnistua. Kokeile lisäksi puuttuvaa kenttää, negatiivista lukua ja ylimääräistä kenttää.

<details><summary>Vertaa malliratkaisuun</summary><p>Vertaa avainjoukkoa sallittuun joukkoon ennen hakasulkujen käyttöä. Tarkista type(row["seats"]) is int ennen lukuarvoa. Hyväksytyn rivin muoto ei vielä takaa vapaita paikkoja.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/json.html)
