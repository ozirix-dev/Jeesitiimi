---
lang: fi
id: resolve
slug: ratkaisu
title: "Säilytä molemmat päätökset"
goal: "Kirjoita yksi toimiva reittirivi ja tarkista se ennen yhdistämisen viimeistelyä."
status: published
check:
  prompt: "Miksi pelkkä puhdas merkkitarkistus ei riitä?"
  answer: 1
  options:
    - ["Git vaatii verkkoyhteyden","Kaikki tähänastiset tarkistukset ovat paikallisia."]
    - ["Muoto voi olla kunnossa ja tieto väärin","Vertaa myös aikaa ja porttia molempiin hyväksyttyihin päätöksiin."]
    - ["Tarkistus luo uuden tallennuksen","Vertailukomento ei tallenna muutosta."]
---

## Ratkaise ensin paperilla tai selaimessa

Järjestäjä muutti vain lähtöaikaa ja opas vain porttia. Tiedoston muoto vaatii yhden rivin. Vertaa alla olevia versioita ja kirjoita ratkaisu muodossa **start=HH:MM | gate=X**.

```text
base    start=09:00 | gate=A
main    start=10:30 | gate=A
gate    start=09:00 | gate=B
```

## Siirrä ratkaisu harjoitusrepoon

Jos kokeilet vain selaimessa, voit tarkistaa vastauksen mallista. Paikallisessa harjoituksessa varmista ensin komennolla **git status --short**, että juuri route.txt on tilassa UU. Avaa se editorissa ja korvaa koko ristiriitalohko yhdellä rivillä. Poista harjoitusriviltä kaikki ristiriitamerkit ja tallenna.

```powershell
Get-Content route.txt
git diff --check
```

## Tarkista tulos

Rivillä pitää näkyä myöhempi aika ja uusi portti. Korjaa merkkivirheet ennen seuraavaa jaksoa. [git diff --check](https://git-scm.com/docs/git-diff) voi havaita jääneitä ristiriitamerkkejä, mutta se ei tiedä, mihin aikaan retki lähtee.

<details><summary>Vertaa malliratkaisuun</summary><p>Oikea rivi on start=10:30 | gate=B. Main antoi kellonajan ja gate portin. Kummankaan haaran valitseminen sellaisenaan ei täytä molempia ehtoja.</p></details>
