---
lang: fi
id: routes-walk
slug: polun-seuranta
title: "Pysäytä silmukka ja säilytä reitti"
goal: "Tuota ymmärrettävä jälki jokaisesta tarkistetusta polusta."
status: published
check:
  prompt: "Miksi nähtyjen polkujen joukko luodaan jokaiselle lähdölle erikseen?"
  answer: 2
  options:
    - ["Silloin puuttuva sivu syntyy.","Tarkistin ei luo sivuja."]
    - ["Muuten kohdekoodi vaihtuu.","Säännön tilakoodi ei muutu kulun aikana."]
    - ["Jaettu kohde ei tarkoita paluuta omalle reitille.","Silmukka on saman kulun sisäinen toisto."]
---

## Harjoitus

Toteuta trace kohdassa TODO 3. Aloita jälki lähtöpolulla ja pidä jokaiselle kutsulle oma Set. Kun nykyiselle polulle on sääntö, tarkista ensin onko polku jo nähty. Jos on, palauta LOOP ja kertynyt jälki. Muuten merkitse polku nähdyksi, seuraa kohdetta ja lisää se polkujen luetteloon.

Kun sääntöä ei ole, tarkista ensin kohteen olemassaolo. Puuttuva antaa MISSING. Olemassa oleva antaa CHAIN, jos jäljessä on yli kaksi polkua. Muutoin tulos on OK.

```text
/loop -> /back -> /loop
/lake -> /stop -> /trails/lake
```

## Tarkista tulos

Tuloksen on oltava olio, jossa on state ja trail. Tarkista /loop, /lake, /lost ja suoraan olemassa oleva /. Testaa myös itsensä kohteeksi nimeävä sääntö.

<details><summary>Vertaa malliratkaisuun</summary><p>/loop → /back → /loop on silmukka. /lake → /stop → /trails/lake on toimiva ketju, jota tässä lyhennetään. Kaksi eri lähtöä voivat jakaa kohteen ilman silmukkaa.</p></details>
