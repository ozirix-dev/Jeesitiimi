---
id: merge-conflict
lang: fi
title: Yhdistämisristiriita
summary: Yhdistämisristiriita syntyy, kun Git ei voi päätellä, kumpi kahdesta muutoksesta pitäisi säilyttää samassa kohdassa tiedostoa.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - merge conflict
  - konflikti
  - ristiriita
related:
  - merge-base
  - merge-commit
  - commit
guides:
  - /articles/github-pat
sources:
  - title: Git – git-merge documentation
    url: https://git-scm.com/docs/git-merge
  - title: GitHub – Resolving a merge conflict
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-on-github
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Yhdistämisristiriita on tilanne, jossa Git pystyy havaitsemaan kaksi erilaista
muutosta samaan kohtaan, mutta ei pysty päättelemään, kumpi on oikea. Git
pysähtyy ja pyytää ihmistä ratkaisemaan tilanteen.

## Selkokielellä

Kaksi ihmistä muokkaa samaa lausetta eri tavalla. Git osaa yhdistää muutokset,
jotka osuvat eri kohtiin. Kun ne osuvat samaan kohtaan, Git ei arvaa. Se jättää
molemmat versiot näkyviin ja merkitsee kohdan ristiriidaksi.

## Teknisemmin

Ristiriita syntyy yleensä kolmen version vertailusta: yhteinen kanta (merge
base), oma haara ja kohdehaara. Jos vain toinen puoli muutti kohtaa, muutos
voidaan ottaa suoraan. Jos molemmat muuttivat samaa kohtaa eri tavalla, Git
merkitsee alueen:

```text
<<<<<<< HEAD
Nykyinen rivi kohdehaarassa
=======
Toinen rivi omassa haarassa
>>>>>>> feature/uusi-teksti
```

Ratkaisu tarkoittaa, että tiedostoon jää täsmälleen se lopputulos, jonka haluat
julkaista. Merkinnät poistetaan, tiedosto validoidaan ja muutos viimeistellään
tallennuksella.

Ristiriita ei ole virhe. Se on merkki siitä, että Git huomasi tilanteen, jota
se ei voi ratkaista turvallisesti yksin.

## Käytännön esimerkki

```bash
git switch main
git merge feature/uusi-teksti
# CONFLICT (content): Merge conflict in ohje.md

git status
# both modified: ohje.md

# Muokkaa tiedosto haluttuun muotoon ja poista merkit
git add ohje.md
git commit
```

Ennen tallennusta kannattaa ajaa projektin testit. Pelkkä merkkien poistaminen
ei takaa, että lopputulos on toimiva.

## Yleisimmät virhekäsitykset

- **"Ristiriita pitää ratkaista valitsemalla jompikumpi puoli."** Usein oikea
  ratkaisu yhdistää molempien tarkoituksen. Siksi molempien haarojen tarkoitus
  pitää ymmärtää ennen ratkaisua.
- **"Merkkien poistaminen riittää."** Tiedosto voi olla syntaktisesti ehjä mutta
  toiminnallisesti väärä.
- **"Ristiriita tarkoittaa, että joku teki virheen."** Kyse on normaalista
  tilanteesta, kun kaksi työtä osuu samaan kohtaan.

## Aiheeseen liittyvät käsitteet

Ratkaisun ymmärtäminen vaatii yhteisen kannan, yhdistämistallennuksen ja
Git-tallennuksen käsitteet.

## Lähteet

- Gitin `git-merge`-dokumentaatio kuvaa ristiriitojen synnyn ja ratkaisun.
- GitHubin ohje näyttää ristiriidan ratkaisemisen selaimessa.
