---
lang: fi
id: parallel
slug: rinnakkaiset-muutokset
title: "Tee kaksi rinnakkaista muutosta"
goal: "Muokkaa samaa riviä eri haaroissa niin, että molemmilla on yhteinen lähtökohta."
status: published
check:
  prompt: "Portti näyttää taas A:ta main-haaraan vaihdon jälkeen. Mitä tapahtui?"
  answer: 0
  options:
    - ["Työkansio näyttää valitun haaran version","Tarkista gate-haaran tallennus komennolla git show gate:route.txt."]
    - ["Porttimuutos hävisi","Tallennettu muutos kuuluu yhä gate-haaraan."]
    - ["Haarat yhdistyivät automaattisesti","Haaran vaihto ei yhdistä niiden historiaa."]
---

## Tarkista aina ennen kirjoittamista

Aja **git status -sb**. Jatka vain puhtaasta main-haarasta edellisen jakson harjoitusrepossa. Set-Content korvaa tässä ainoastaan harjoituksen route.txt-tiedoston sisällön. Tarkista haaran vaihto ennen jokaista kirjoitusta.

## Oppaan muutos

```powershell
git switch -c gate
git status -sb
```

Kun haara on **gate**, vaihda vain portti. Lue vertailu ennen tallennusta.

```powershell
Set-Content -Encoding ascii route.txt 'start=09:00 | gate=B'
git diff -- route.txt
```

```powershell
git add -- route.txt
git commit -m "Move departure to gate B"
git switch main
git status -sb
Get-Content route.txt
```

## Järjestäjän muutos

Varmista, että olet takaisin main-haarassa ja portti on jälleen A. Vaihda nyt vain aikaa.

```powershell
Set-Content -Encoding ascii route.txt 'start=10:30 | gate=A'
git diff -- route.txt
```

```powershell
git add -- route.txt
git commit -m "Delay departure to 10:30"
git log --graph --oneline --all --decorate
git merge-base main gate
```

## Tarkista tulos

Kummallakin haaralla on oma uusi tallennus. Vertaa viimeisen komennon pitkän tunnisteen alkua ensimmäisen jakson tunnisteeseen. Jos haarat ovatkin peräkkäin, selvitä lähtöhaara ennen yhdistämistä.

<details><summary>Vertaa malliratkaisuun</summary><p>Yhteinen kanta sisältää ajan 09:00 ja portin A. Molemmat uudet tallennukset muuttavat eri tietoa samalla rivillä.</p></details>
