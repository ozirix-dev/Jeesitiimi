---
lang: fi
id: ledger-retry
slug: uusinnat
title: "Erota uusintaviesti tunnisteristiriidasta"
goal: "Käsittele sama kelvollinen tapahtuma enintään kerran yhden ajon aikana."
status: published
check:
  prompt: "Miksi seen ja active ovat erillisiä?"
  answer: 1
  options:
    - ["Sanakirjassa saa olla vain yksi arvo.","Yhdessä sanakirjassa voi olla paljon avaimia."]
    - ["Kaikki käsitellyt pyynnöt eivät ole voimassa olevia varauksia.","Esimerkiksi full jättää tunnisteen muttei varausta."]
    - ["Peruutus poistaa kaiken historian.","Vain voimassa oleva varaus poistuu."]
---

## Harjoitus

Täydennä TODO 2. Pidä seen-sanakirjassa ensimmäinen rakenteeltaan kelvollinen tapahtuma kullakin tunnuksella. Jos tunnus on tuttu, vertaa jäsennettyjä sanakirjoja. Sama sisältö saa vastauksen retry, eri sisältö conflict. Molemmissa tapauksissa siirrytään seuraavaan riviin tilaa muuttamatta.

Tallenna uusi tunnus ennen paikkojen tarkistamista. Kokeile ensin a:ta eri kenttäjärjestyksessä ja sitten eri paikkamäärällä.

## Tarkista tulos

Tarkista myös b:n toinen esiintymä. Jälkimmäinen b ei saa hyötyä paikkojen vapautumisesta. Selitä, miksi järjestelmä ei muista mitään seuraavassa prosessissa.

<details><summary>Vertaa malliratkaisuun</summary><p>Sanakirjojen yhtäsuuruus ei riipu avainten järjestyksestä. Ensimmäinen kelvollinen yritys jää seen-rakenteeseen myös full-päätöksen jälkeen. Muisti on paikallinen yhdelle kutsulle.</p></details>
