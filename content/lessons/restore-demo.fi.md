---
lang: fi
id: restore-demo
slug: naytto
title: "Johda palautusharjoitus"
goal: "Päätät näytön perusteella, voiko palvelun avaamista ehdottaa."
status: published
check:
  prompt: "Mitä suosittelet, kun tapahtuma 32 puuttuu?"
  answer: 1
  options:
    - ["Avaan heti, koska rakenne on ehjä.","Sisältöä koskeva ehto jäi täyttymättä."]
    - ["Pidän kirjoitukset suljettuina ja selvitän puutteen.","Vahvistettu D puuttuu palautetusta luettelosta."]
    - ["Poistan D:n odotuksesta.","Odotuksen muuttaminen peittäisi tietohävikin."]
---

## Itsenäinen näyttö

Tee omaan tiedostokopioon uusi koe. Jätä JOURNAL-listasta pois tapahtuma 32 muuttamatta lokia tai odotuksia. Ennusta tulos ja aja tavallinen ohjelma. Tallenna pysäytyssyy. Palauta tapahtuma ja suorita molemmat tarkistukset.

Kirjoita seuraavalle päivystäjälle lyhyt tilanneviesti. Sisällytä vaikutus, ajankohta, varmistettu palautuspiste, kaksi mittaria ja ehdot avaamiselle. Anna yksi korjausehdotus tuontityöhön.

```powershell
python restore.py
$LASTEXITCODE
python restore.py --test
```

## Tarkista tulos

Vajaa loki tuottaa STOP final ja paluukoodin 1. Täysi loki palauttaa neljä varausta ja viisi testiä läpäisee. Erota suositus todellisesta palvelun avaamisesta.

<details><summary>Vertaa malliratkaisuun</summary><p>Työ 8 poisti B:n. Palautin kopion A erilliseen kantaan, toistin tapahtumat 31 ja 32 ja tarkistin tunnukset. Katko oli kahdeksan minuuttia, hävikki nolla varausta. Ehdotan avaamista vasta vertaisarvion jälkeen. Lisätään tuontiin puuttuvien tunnusten tarkistus ennen vahvistusta.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup)
