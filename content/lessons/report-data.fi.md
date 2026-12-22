---
lang: fi
id: report-data
slug: raportti
title: "Luovuta toistettava raportti"
goal: "Varmista tulos kahdella toteutuksella, kun lähtöehdot muuttuvat."
status: published
check:
  prompt: "Milloin nolla on luotettava tulos?"
  answer: 0
  options:
    - ["Kun lähde luettiin ja valinta oli tyhjä","Raporttiin voi kirjata myös luettujen rivien määrän."]
    - ["Kun tiedostoa ei löytynyt","Silloin lähtötietoja ei ole vahvistettu."]
    - ["Kun toinen komento epäonnistui","Virhe pitää tutkia ennen hyväksyntää."]
---

## Itsenäinen näyttö

Palaa alkuperäiseen tiedostoon. Vaihda kummassakin ohjelmassa portiksi A. Raportoi lähteen rivimäärä, valitut tunnisteet, osuuksien summa ja koko aineiston poikkeamat.

Kokeile lisäksi porttia C, jolle ei ole lähtöjä. Päätä, miten erotat tyhjän valinnan puuttuvasta tiedostosta. Varmista tiedoston olemassaolo ennen laskua.

## Tarkista tulos

Anna toistajalle tiedosto, komennot ja hyväksymisrajat. Molempien toteutusten on löydettävä sama aineisto. Jos PowerShellin tyhjä summa ei näytä nollaa, käsittele tyhjä valinta erikseen vasta onnistuneen luvun jälkeen.

<details><summary>Vertaa malliratkaisuun</summary><p>Portti A sisältää R1:n ja R4:n, yhteensä 3. Portille C tulos on 0 hyväksytystä lähteestä. Puuttuva tiedosto on virhe. Poikkeamat R3 ja R6 raportoidaan erikseen.</p></details>
