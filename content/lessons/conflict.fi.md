---
lang: fi
id: conflict
slug: ristiriita
title: "Tutki yhdistämisristiriitaa"
goal: "Erota yhteinen kanta ja kummankin tekijän versio ennen tiedoston muokkaamista."
status: published
check:
  prompt: "Mistä saat alkuperäisen rivin tämän ristiriidan aikana?"
  answer: 2
  options:
    - ["git show :2:route.txt","Vaihe 2 näyttää tässä main-haaran muuttaman ajan."]
    - ["git show :3:route.txt","Vaihe 3 sisältää jo porttimuutoksen."]
    - ["git show :1:route.txt","Ensimmäinen vaihe näyttää molemmille yhteisen kannan."]
---

## Ennusta tulos

Kumpikin haara muutti samaa riviä eri tavalla. Aja **git status -sb**. Älä jatka, jos haara ei ole main tai listassa on keskeneräistä työtä.

```powershell
git merge gate
```

Tässä harjoituksessa **CONFLICT** ja epäonnistumista osoittava paluukoodi ovat odotettuja. Älä käynnistä uutta yhdistämistä kesken tilanteen. Jos Git ilmoittaakin onnistumisesta, tarkista haarojen historia ja tiedoston sisältö.

## Lue kolme versiota

```powershell
git status --short
git ls-files -u
git show :1:route.txt
git show :2:route.txt
git show :3:route.txt
```

Tässä tavallisessa yhdistämisessä 1 on yhteinen kanta, 2 nykyinen main ja 3 mukaan tuotava gate. Kirjaa kustakin aika ja portti. Työtiedoston merkit voivat vaihdella Gitin asetusten mukaan.

## Tarkista tulos

Tilassa näkyy **UU route.txt** ja hakemistossa kolme vaihetta. Älä valitse tiedostoa tallennukseen, ennen kuin osaat selittää kummankin muutoksen.

## Jos haluat keskeyttää

Jos aloitit puhtaasta tilasta ja keskeneräisiä ratkaisuja ei tarvitse säästää, **git merge --abort** yrittää palauttaa yhdistämistä edeltäneen tilan. Tarkista tila ja tiedosto. Aloita silloin uudelleen tämän jakson alusta. [Gitin yhdistämisohje](https://git-scm.com/docs/git-merge) kuvaa myös palautuksen rajat.

<details><summary>Vertaa malliratkaisuun</summary><p>Kanta on 09:00 ja A, main 10:30 ja A, gate 09:00 ja B. Pelkkä toisen haaran versio hukkaisi yhden päätöksen.</p></details>
