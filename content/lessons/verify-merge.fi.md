---
lang: fi
id: verify-merge
slug: todentaminen
title: "Todenna yhdistämisen tulos"
goal: "Varmista rivin täsmällinen sisältö ja molempien haarojen säilyminen historiassa."
status: published
check:
  prompt: "Miksi vertailu main-haaraan näyttää vain portin muuttuneen?"
  answer: 0
  options:
    - ["Uusi aika oli jo main-haarassa","Vertailu kertoo eron lähtöversioon. Se ei luettele kaikkia voimassa olevia päätöksiä."]
    - ["Aika jäi vahingossa pois","Varmista tulos lukemalla HEAD:route.txt."]
    - ["Git ei vertaa numeroita","Git vertailee myös tekstirivin numeroita."]
---

## Testaa ennen valintaa

Aja vasta kun olet ratkaissut ristiriidan. Tarkistus vaatii yhden rivin ja vertaa myös kirjainkokoa.

```powershell
$lines = @(Get-Content route.txt)
if ($lines.Count -ne 1 -or $lines[0] -cne 'start=10:30 | gate=B') { throw 'Check route.txt' }
```

Jos saat virheen, palaa muokkaamaan tiedostoa. Kun testi menee läpi, tarkista vielä Gitille valittu muutos.

```powershell
git add -- route.txt
git diff --cached --check
git diff --cached -- route.txt
git status
```

Vertailun lähtökohta on tässä main. Siksi vain portin pitäisi muuttua. Jos huomaat virheen, korjaa tiedosto ja toista tarkistus sekä valinta.

## Viimeistele

```powershell
git commit -m "Keep revised time and gate B"
git rev-list --parents -n 1 HEAD
git show HEAD^1:route.txt
git show HEAD^2:route.txt
git show HEAD:route.txt
git status -sb
```

## Tarkista tulos

Tunnisterivillä on kolme tunnistetta. Ensimmäinen on uusi tallennus ja kaksi muuta sen vanhempia. Tarkista niiden tiedot ja varmista, että työkansio on puhdas.

<details><summary>Vertaa malliratkaisuun</summary><p>Ensimmäiseltä vanhemmalta tuli 10:30 ja toiselta B. Uudessa tallennuksessa on molemmat. Jos vanhempia on vain yksi, selvitä mistä yhdistäminen alkoi.</p></details>
