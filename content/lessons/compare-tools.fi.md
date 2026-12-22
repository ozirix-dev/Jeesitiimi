---
lang: fi
id: compare-tools
slug: vertailu
title: "Etsi virhe samasta summasta"
goal: "Vertaile tunnistejoukkoja ennen tulosten hyväksymistä."
status: published
check:
  prompt: "Mikä muutos voi säilyttää summan virheestä huolimatta?"
  answer: 2
  options:
    - ["Kaikkien rivien ohittaminen","Alkuperäinen summa ei ollut nolla."]
    - ["Hyväksytyn määrän kasvattaminen yhdellä","Muiden arvojen pysyessä samoina summa muuttuu."]
    - ["Tunnisteen korvaaminen toisen rivin tunnisteella","Arvot säilyvät, mutta tieto kohdistuu väärin."]
---

## Harjoitus

Tee aineistosta erillinen kokeilukopio. Muuta R5:n tunnisteeksi R2 paikkamäärää muuttamatta. Suorita molemmat laskut uudelleen kopion nimellä. Lisää alla olevat tunnisteiden toistumisen tarkistukset.

Vaihda esimerkkikomennoissa tiedostonimeksi oman kopiosi nimi.

```powershell
Import-Csv ./copy.csv | Group-Object id -CaseSensitive | Where-Object Count -gt 1
```

```bash
awk -F, 'NR > 1 && ++seen[$1] == 2 {print $1}' copy.csv
```

## Tarkista tulos

Summa voi pysyä viidessä, vaikka R2 esiintyy kahdesti. Alkuperäisestä ei löydy toistoa. Jos kumpikin raportti on tyhjä, varmista että luet kokeilukopiota.

<details><summary>Vertaa malliratkaisuun</summary><p>Sama summa ei todista lähtöjen olevan samat. Vaadi yksilölliset tunnisteet ja vertaa hyväksyttyjä sekä hylättyjä rivejä.</p></details>
