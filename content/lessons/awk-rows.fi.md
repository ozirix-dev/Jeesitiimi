---
lang: fi
id: awk-rows
slug: linux
title: "Toista suodatus Linuxissa"
goal: "Tuota sama tulos Bashissa käyttämällä awk-ohjelman kenttiä."
status: published
check:
  prompt: "Mikä estää otsikon tulkinnan dataksi?"
  answer: 0
  options:
    - ["NR > 1","Ensimmäinen rivi on tässä tiedostossa otsikko."]
    - ["-F,","Se määrittää kenttäerottimen."]
    - ["END","Se määrää lopputulostuksen ajan."]
---

## Harjoitus

Aja komento Bashissa aineiston kansiossa. Erotin on pilkku. NR on rivinumero ja $2 toinen kenttä. Ensimmäinen rivi ohitetaan. Rivin viimeisestä kentästä siivotaan mahdollinen Windowsin rivinlopun palautusmerkki.

Suojaa awk-ohjelma yksinkertaisilla lainausmerkeillä, jotta Bash ei korvaa kenttäviittauksia.

```bash
awk -F, 'NR > 1 {
  sub(/\r$/, "", $3)
  if ($2 == "B" && $3 ~ /^[1-9]$/) {print $1; sum += $3}
} END {print sum + 0}' trips.csv
```

## Tarkista tulos

Tulos on R2, R5 ja 5 omilla riveillään. Jos summa on nolla, tarkista erotin ja kenttien järjestys tulostamalla ensin vain kaksi ensimmäistä riviä.

<details><summary>Vertaa malliratkaisuun</summary><p>END käsittelee kertyneen summan aineiston lukemisen jälkeen. Nollan lisäys tuottaa myös tyhjälle valinnalle numeerisen tuloksen.</p></details>

[Lue lisää · man7.org](https://man7.org/linux/man-pages/man1/awk.1p.html)
