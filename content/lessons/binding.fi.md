---
lang: fi
id: binding
slug: parametrit
title: "Välitä tunnus parametrina"
goal: "Pidä SQL-lause ja sen käsittelemä arvo erillään."
status: published
check:
  prompt: "Mikä sopii yhteen paikkamerkkiin, kun trip on merkkijono R1?"
  answer: 2
  options:
    - ["(trip)","Sulkeet yksin jättävät merkkijonon kahden merkin sarjaksi."]
    - ["(trip, trip)","Kaksi arvoa ei vastaa yhtä paikkamerkkiä."]
    - ["(trip,)","Monikossa on tasan yksi sidottava arvo."]
---

## Harjoitus

Palaa alkuperäiseen tiedostoon. Lisää esimerkki ennen lopun tulostuksia. Tutki UPDATE- ja SELECT-lauseiden kysymysmerkkejä. Molempiin sidotaan yksi arvo. Kokeile ensin heittomerkin sisältävää tunnusta ja sitten tavallista R1-tunnusta erillisissä ajoissa.

```python
print(reserve("O'Neil"))
```

## Tarkista tulos

Vertaa ensimmäistä vastausta ja sitä seuraavaa kolmen numeron sarjaa. Perustele, miksi yhden alkion jälkeen on pilkku. Pidä itse SQL-teksti samana.

<details><summary>Vertaa malliratkaisuun</summary><p>O'Neil antaa 404 ja säilyttää viimeisen paikan. R1 antaa 201 ja seuraavat vastaukset ovat 409, 409, 404. Pilkku tekee arvosta yhden alkion monikon.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
