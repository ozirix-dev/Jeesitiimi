---
lang: fi
id: ledger-replay
slug: tilaehto
title: "Todenna paikkojen säilyminen"
goal: "Näytä, että jokainen kirjattu tilamuutos säilyttää kokonaiskapasiteetin."
status: published
check:
  prompt: "Mitä kahdella erillisellä replay-kutsulla koetellaan?"
  answer: 1
  options:
    - ["Verkkoyhteyden viivettä.","Harjoitus käyttää muistissa olevaa listaa."]
    - ["Vuotaako edellisen ajon tila uuteen ajoon?","Sama syöte tarvitsee saman lähtötilan."]
    - ["Tiedoston käyttöoikeuksia.","Funktio ei avaa tiedostoja."]
---

## Harjoitus

Lisää TODO 4:ään alla oleva ehto varauksen ja peruutuksen yhteisen haaran jälkeen. Aja testi. Muuta sitten erillisessä kopiossa paikkojen palautus aina yhden paikan suuruiseksi. Kirjaa ensimmäinen rikkoutuva tapahtuma.

Palauta koodi. Aja replay samalla syötteellä kahdesti ja vertaa kaikkia palautusarvoja. Kokeile myös tyhjää listaa kapasiteetilla nolla.

```python
assert 0 <= free <= capacity and free + sum(active.values()) == capacity
```

## Tarkista tulos

Selitä, miksi tilaehto ei yksin todista varausten tunnisteita oikeiksi. Tarkista lisäksi päätösten järjestys ja aktiiviset avaimet. Käytä assert-lauseita testaukseen ja pidä syötteen tarkistukset varsinaisessa koodissa.

<details><summary>Vertaa malliratkaisuun</summary><p>Väärä yhden paikan palautus rikkoo yhtälön c:n kohdalla. Pelkkä summa ei paljasta kahta keskenään vaihtunutta tunnusta. Eri ajoissa tila luodaan aina alusta.</p></details>
