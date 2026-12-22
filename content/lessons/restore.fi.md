---
lang: fi
id: restore
slug: palautuskoe
title: "Todenna peruutus ja palautus"
goal: "Erota keskeneräisen tapahtuman peruminen vahvistetun muutoksen palautuksesta."
status: published
check:
  prompt: "Miten jo vahvistettu vähennys kumottiin kokeessa?"
  answer: 1
  options:
    - ["Kutsuttiin rollback vahvistuksen jälkeen.","Peruutus koskee keskeneräistä tapahtumaa."]
    - ["Kopio palautettiin takaisin työkantaan.","Kopion sisältö korvasi uudemman tilan."]
    - ["Suljettiin kopio.","Kopion sulkeminen yksin ei muuta työkantaa."]
---

## Harjoitus

Lisää koe puhtaaseen tiedostoon ennen lopun kahta tulostusta. Lähtörivi on jo vahvistettu. Ota kopio ennen muutosta ja ennusta kummankin SELECT-kyselyn tulos.

Aja ensin koko koe ja sitten toinen ajo ilman snapshot.backup(db) -riviä. Käytä vain harjoituksen muistikantoja.

```python
snapshot = sqlite3.connect(":memory:")
db.backup(snapshot)
db.execute("UPDATE trips SET free = 0 WHERE id = 'R1'")
db.rollback()
print(db.execute("SELECT free FROM trips").fetchone()[0])
print(reserve("R1"))
print(db.execute("SELECT free FROM trips").fetchone()[0])
snapshot.backup(db)
snapshot.close()
```

## Tarkista tulos

Vertaa lopun kolmea vastausta molemmissa ajoissa. Kirjoita ylös, mihin hetkeen palautus vie ja mikä myöhempi muutos sen vuoksi häviää.

<details><summary>Vertaa malliratkaisuun</summary><p>rollback palauttaa vahvistamattoman vähennyksen, joten kysely antaa 1. Vahvistetun varauksen jälkeen arvo on 0. Kopion palautus poistaa tämän varauksen vaikutuksen, jolloin ensimmäinen loppukutsu onnistuu jälleen.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
