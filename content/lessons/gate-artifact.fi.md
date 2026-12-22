---
lang: fi
id: gate-artifact
slug: paketin-tunnus
title: "Seuraa samaa pakettia"
goal: "Sidot esikatselun ja julkaisupyynnön yhteen rakennettuun versioon."
status: published
check:
  prompt: "Ehdokas on r7, paketti ja esikatselu r8. Mitä teet?"
  answer: 0
  options:
    - ["Pysäytän päätöksen ennen hyväksyntää.","Esikatselu koski eri versiota kuin pyyntö."]
    - ["Hyväksyn, koska kaksi arvoa täsmää.","Myös pyydetyn version pitää täsmätä."]
    - ["Korvaan pyynnön automaattisesti versiolla r8.","Muuttaisit hyväksyttävää kohdetta huomaamatta."]
---

## Harjoitus

Kirjoita kolme tunnusta rinnakkain tapauksille build ja preview. Määrittele sallittu ehdokas merkkijonoksi, joka alkaa r-kirjaimella ja jatkuu positiivisella kokonaisluvulla ilman etunollia.

Korvaa toinen TODO. Jos muoto on väärä tai built ja preview eivät molemmat vastaa ehdokasta, palauta `BLOCK package`. Älä rakenna pakettia uudestaan tässä vaiheessa.

## Tarkista tulos

Nyt seitsemän alkuperäistä testiä läpäisee. Selitä, miksi myös kolme keskenään samaa tyhjää arvoa pitää hylätä.

<details><summary>Vertaa malliratkaisuun</summary><p>Muototarkistukseen käy merkkijonolle /^r[1-9][0-9]*$/. Vertaa sen jälkeen tunnuksia tiukasti. Tässä tunnus kuvaa yhtä muuttumatonta pakettia. Oikeassa putkessa sama nimi voi viitata muuttuneeseen sisältöön, joten tarkista myös sisällön tiiviste.</p></details>
