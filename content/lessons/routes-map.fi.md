---
lang: fi
id: routes-map
slug: lahteet
title: "Estä ristiriitaiset lähteet"
goal: "Rakenna sääntökartta menettämättä päällekkäistä määritystä."
status: published
check:
  prompt: "Mikä määrittää avaimen tässä kartassa?"
  answer: 1
  options:
    - ["Uusi kohdepolku.","Useampi lähde voi päätyä samaan kohteeseen."]
    - ["Vanha lähdepolku.","Jokaisesta lähteestä saa lähteä yksi sääntö."]
    - ["Vastauskoodi.","Monessa säännössä käytetään samaa koodia."]
---

## Harjoitus

Täydennä TODO 2. Tarkista rules.has(from) ennen tallennusta. Jos lähde on jo olemassa, heitä sanalla Duplicate alkava virhe. Muuten lisää lähteen avaimeen olio, joka sisältää kentät to ja code.

Tee kokeilukopio ja lisää toinen /walk-rivi eri kohteella. Kokeile sen jälkeen kahta eri lähdettä, jotka vievät samalle sivulle. Tallenna myös käytetty tilakoodi.

## Tarkista tulos

Sama lähde kahdesti pysäyttää tarkistuksen. Kahden eri osoitteen yhdistäminen samalle uudelle sivulle on sallittu. Palaa alkuperäiseen syötteeseen ennen seuraavaa jaksoa.

<details><summary>Vertaa malliratkaisuun</summary><p>Map.set korvaisi vanhan arvon samalla avaimella. Duplikaatin voi havaita ennen tätä. Projektin sääntö estää myös kaksi samanlaista riviä.</p></details>
