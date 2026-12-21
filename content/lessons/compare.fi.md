---
lang: fi
id: compare
slug: muutosten-vertailu
title: "Vertaa kahta versiota"
goal: "Erota tiedoston tallentaminen Gitin tallennuspisteestä."
status: published
---

## Muuta yhtä kohtaa

Vaihda index.html-tiedostossa kohteen nimi Lähimetsästä Rantapoluksi. Tallenna editorissa. Katso PowerShellissä, mikä muuttui ja mikä on viimeisin tallennuspiste.

```powershell
git diff -- index.html
git log -1 --oneline
```

Miinus näyttää aiemman rivin ja plus uuden. Historia ei vielä muuttunut. Valitse tiedosto tallennukseen ja tarkista ehdotus.

```powershell
git add -- index.html
git diff --cached
```

Kun näet vain haluamasi muutoksen, kirjaa syy lyhyesti.

```powershell
git commit -m "Change destination"
git log -2 --oneline
git diff HEAD~1 HEAD -- index.html
```

## Tarkista tulos

Historiassa on kaksi eri tunnistetta. Viimeinen vertailu näyttää kohteen muutoksen.

<details><summary>Tarvitsetko vihjeen?</summary><p>git diff ilman lisävalintoja näyttää työssä olevat muutokset, joita et ole vielä valinnut.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Jos vertailu on tyhjä, katso git status ja git diff --cached. Tallennuksen jälkeen käytä kahden version vertailua. HEAD tarkoittaa nykyistä versiota.</p></details>
