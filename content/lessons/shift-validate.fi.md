---
lang: fi
id: shift-validate
slug: syotesopimus
title: "Tarkista pyynnön rakenne palvelimella"
goal: "Erota kelvoton viesti muodoltaan oikeasta mutta vanhentuneesta muutoksesta."
status: published
check:
  prompt: "Mikä sopii versionumeroksi ennen nykytilan vertailua?"
  answer: 0
  options:
    - ["Kokonaisluku 0","Ensimmäinen lukukerta palauttaa version nolla."]
    - ["Totuusarvo false","Sopimus vaatii varsinaisen kokonaisluvun."]
    - ["Merkkijono \"0\"","Palvelin ei muuta merkkijonoa automaattisesti luvuksi."]
---

## Harjoitus

Lue verify-funktion ensimmäinen silmukka. Se lähettää JSON-pyyntöjä oikealle paikalliselle rajapinnalle ilman lomaketta. Korjaa change-funktion TODO 1. Vaadi sanakirja, jossa on täsmälleen team ja version. Ryhmä on blue tai green. Versio on kokonaisluku nollasta lukuun 2 potenssiin 63 miinus 2 asti. Näin seuraavalle numerolle jää tilaa.

Hylkää totuusarvo, merkkijono ja ylimääräinen kenttä. Palauta 400 ja bad ennen tietokantaan kirjoittamista. Lisää alla olevat tapaukset verify-funktioon heti initial-muuttujan jälkeen.

```python
for value in ["0", 0.5, None]:
    assert call({"team": "blue", "version": value}) == (400, initial, "bad")
assert call({"team": "blue", "version": 0, "extra": 1}) == (400, initial, "bad")
```

## Tarkista tulos

Aja **python shifts.py --test** ilman optimointia. Ensimmäisen epäonnistumisen pitäisi siirtyä kohtaan Stale edit. Varmista, että virheellinen pyyntö palauttaa muuttumattoman tilan. Miksi oikeanmuotoinen versio 7 voi silti olla väärä?

<details><summary>Vertaa malliratkaisuun</summary><p>Tarkista ensin sanakirjan tyyppi ja avainjoukko. Käytä versiolle täsmällistä int-tyyppiä, sillä myös bool läpäisisi isinstance-tarkistuksen. Nykyisen version vastaavuus ratkaistaan vasta kirjoituksessa.</p></details>
