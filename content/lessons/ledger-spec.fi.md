---
lang: fi
id: ledger-spec
slug: tapahtumat
title: "Piirrä tilanne jokaisen tapahtuman jälkeen"
goal: "Muodosta kolmipaikkaisen retken tila seitsemästä viestistä."
status: published
check:
  prompt: "Miksi sama b ei voi onnistua peruutuksen jälkeen?"
  answer: 2
  options:
    - ["Peruutus ei vapauta paikkoja.","Se palauttaa a:n molemmat paikat."]
    - ["Pyynnön b koko on liian suuri koko retkelle.","Kaksi mahtuu kolmen paikan retkelle."]
    - ["Aiempi kelvollinen pyyntö kulutti jo tunnisteen.","Uusi yritys tarvitsee uuden tunnisteen."]
---

## Harjoitus

Tallenna **ledger.py** ja avaa SAMPLE. Ensimmäinen varaus `a` koskee kahta paikkaa. Sama viesti voi tulla kahdesti eri kenttäjärjestyksessä. Täysi retki ei jonota pyyntöjä. Uusi varausyritys tarvitsee uuden tunnisteen.

Kirjaa jokaiselle tapahtumalle tunnus, päätös, aktiiviset varaukset ja vapaat paikat. Aja tiedosto tavallisella Pythonilla. Odota lopussa testivirhettä. Säilytä epäonnistunut tuloste.

```bash
python ledger.py
```

## Tarkista tulos

Etsi ensimmäinen kohta, jossa oma ennusteesi ja tuloste eroavat. Miksi lopullinen paikkamäärä ei yksin riitä oikeellisuuden osoittamiseen?

<details><summary>Vertaa malliratkaisuun</summary><p>Toinen a on uusinta. Pyyntö b saa vastauksen full. Peruutus c vapauttaa kaksi paikkaa. Sama b pysyy uusintana. Lopussa vain e on aktiivinen ja vapaita paikkoja on nolla.</p></details>
