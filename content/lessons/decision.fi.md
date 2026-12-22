---
lang: fi
id: decision
slug: paatos
title: "Tee perusteltu katselmointipäätös"
goal: "Tarkista uusi tapaus itsenäisesti ja muuta päätöstä, kun näyttö muuttuu."
status: published
check:
  prompt: "Mitä onnistunut napsautustesti yksin todistaa?"
  answer: 1
  options:
    - ["Myös vanhat osoitteet toimivat","Koe ei avannut vanhaa osoitetta lainkaan."]
    - ["Testattu uusi linkki toimii","Tämä havainto koskee vain testin käyttämää reittiä ja versiota."]
    - ["Versio voidaan yhdistää","Yhdistämisen ehdot ja oikeudet tarkistetaan erikseen."]
---

## Lopputehtävä numero 57

Tehtävänä on vaihtaa linkin teksti muotoon **Näytä kartta**. Vanhan suoran osoitteen **#kartta** pitää säilyä. Ehdotuksen uusimmassa versiossa **c57a101** sekä rakennetarkistus että linkin napsautustesti onnistuivat. Testi seuraa vain sivulla näkyvää linkkiä.

```diff
-<a href="#kartta">Kartta</a>
-<h2 id="kartta">Reittikartta</h2>
+<a href="#polku">Näytä kartta</a>
+<h2 id="polku">Reittikartta</h2>
```

Tee päätös ja kirjoita palautteeksi yksi havainto, vaikutus ja pienin korjaus. Kerro, mitä onnistunut testi jätti havaitsematta.

## Uusi näyttö

Tekijä palauttaa molempiin kohtiin tunnisteen kartta. Uusi versio on **d57a102**. Rakennetarkistus onnistui. Linkin ja vanhan suoran osoitteen yhteinen koe on kesken. Mitä odotat? Millä ehdoilla hyväksyt muutoksen?

## Arvioi oma näyttö

Osaat soveltaa, jos löydät virheen vihreistä tuloksista huolimatta, pyydät täsmällistä korjausta ja tunnistat, milloin uusi versio on hyväksyttävissä. Päätös on harjoitus. Oikeassa projektissa yhdistäminen vaatii erillisen oikeuden.

<details><summary>Vertaa malliratkaisuun</summary><p>Pyydä muutoksia versioon c57a101. Uusi linkki toimii, mutta jaettu #kartta ei enää löydä otsikkoa. Säilytä vanha tunniste sekä linkissä että otsikossa. Odota d57a102-version molempien kulkureittien testiä ja hyväksy vasta, kun se onnistuu, muu rajaus pitää ja tarkistettu versio on edelleen sama.</p></details>
