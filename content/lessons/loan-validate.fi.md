---
lang: fi
id: loan-validate
slug: lainasopimus
title: "Vaadi molemmat määrät"
goal: "Pidä virheelliset pyynnöt erossa hyväksyttävästä varastopulasta."
status: published
check:
  prompt: "Mikä on kelvollinen mutta nykyisessä varastossa mahdoton pyyntö?"
  answer: 1
  options:
    - ["Nolla telttaa ja yksi lamppu.","Molempia tarvitaan vähintään yksi."]
    - ["Kaksi telttaa ja kaksi lamppua.","Molemmat mahtuvat sääntöön mutta lamppuja on yksi."]
    - ["Neljä telttaa ja yksi lamppu.","Pyyntö ylittää sallitun määrän."]
---

## Harjoitus

Tutki change-funktion TODO 1. Sallitut avaimet ovat täsmälleen tent ja lamp. Vaadi kummallekin kokonaisluku väliltä 1–3. Kirjoita tarkistus ennen ensimmäistä UPDATE-lausetta. Käytä tarkkaa int-tyyppiä, jotta totuusarvo ei kelpaa.

Lisää alla olevat kokeet verify-funktioon heti initial-muuttujan jälkeen. Aja **python loans.py --test** ilman optimointivalitsimia. Kirjaa ensimmäinen uusi epäonnistuva tarkistus ja ennusta varaston tila sen jälkeen.

```python
for bad in [{"tent": "2", "lamp": 1}, {"tent": 1}, {"tent": 1, "lamp": 1, "extra": 0}]:
    assert call(bad) == (400, initial, "bad")
```

## Tarkista tulos

Virheellinen rivi antaa 400 ja bad. Muodoltaan sallittu kahden lampun pyyntö etenee nyt varastotarkistukseen. Miksi tulos Partial write on edistystä? Tarkista verify-funktiosta, mitä kolmea lukua se vertaa.

<details><summary>Vertaa malliratkaisuun</summary><p>Aiempi tarkistus hyväksyi myös määrän 4. Kun yläraja on korjattu, testi pääsee seuraavalle virheelle. Se odottaa koodia 409, saldoja 3 ja 1 sekä nollaa lainaa.</p></details>
