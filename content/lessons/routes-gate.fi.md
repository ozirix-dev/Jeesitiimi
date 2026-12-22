---
lang: fi
id: routes-gate
slug: hyvaksyntaraja
title: "Erota työkalun testi muuton hyväksynnästä"
goal: "Varmista, että onnistunut testi voi havaita kelpaamattoman muutoksen."
status: published
check:
  prompt: "Miksi --test voi antaa PASS ja tavallinen ajo koodin 1?"
  answer: 1
  options:
    - ["Node jätti testit ajamatta.","PASS syntyy vasta testien jälkeen."]
    - ["Tarkistin toimii ja lähtöaineisto on viallinen.","Nämä ovat kaksi eri hyväksymiskysymystä."]
    - ["Kaikki vanhat osoitteet toimivat.","Alkuperäinen aineisto sisältää useita vikoja."]
---

## Harjoitus

Lisää TODO 4:ssä lähtöihin kaikki sääntökartan avaimet kirjanmerkkien jälkeen. Käytä Set-rakennetta toistojen poistamiseen. Suorita ensin --test ja sitten normaali tarkistus. Tallenna kumpikin paluukoodi heti komennon jälkeen.

Korvaa TODO 5:n repair omalla merkkijonollasi. Säilytä myös /stop ja /back käytössä. Lyhennä ketju, pura silmukka ja ohjaa puuttuvat polut sisältövastaavan tässä harjoituksessa hyväksymille sivuille. /guide kuuluu juureen, /lake järvireitille ja muut vanhat polut retkiluetteloon tai aiempaan toimivaan kohteeseensa.

```powershell
node routes.mjs --test
$LASTEXITCODE
node routes.mjs
$LASTEXITCODE
node routes.mjs --fixed
$LASTEXITCODE
```

## Tarkista tulos

Testien koodi on 0, lähtöaineiston 1 ja korjatun aineiston 0. Tarkista kaikki seitsemän lähtöä. Säilytä /lake tilapäisenä 302-ohjauksena. Toinenkin testaaja tarvitsee alkuperäiset rikkinäiset säännöt.

<details><summary>Vertaa malliratkaisuun</summary><p>Testi hyväksyy tarkistimen, kun se löytää tarkoitukselliset viat. Normaali ajo torjuu samat viat sisältävän aineiston. Korjattu versio tarkistetaan erikseen --fixed-valinnalla.</p></details>

[Lue lisää · nodejs.org](https://nodejs.org/api/assert.html)
