---
id: git
lang: fi
title: Git
summary: Git on versionhallintajärjestelmä, joka tallentaa tiedostojen muutokset paikallisesti ja mahdollistaa vertailun ja palautuksen.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - Git
  - versionhallinta
  - lähdekoodin hallinta
related:
  - commit
  - branch
  - repository
sources:
  - title: Git – Reference
    url: https://git-scm.com/docs
  - title: Git – About Version Control
    url: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Git on versionhallintajärjestelmä. Se tallentaa projektin historian niin, että
jokainen muutos voidaan myöhemmin löytää, vertailla ja tarvittaessa perua.

## Selkokielellä

Git on kuin aikakone projektille. Voit katsoa, miltä tiedosto näytti viikko sitten,
vertailla kahta versiota ja palata takaisin, jos uusi yritys ei toiminut.

## Teknisemmin

Git tallentaa tiedot tallennuksina. Jokaisella tallennuksella on:

| Osa | Merkitys |
| --- | --- |
| Tiiviste | Yksilöllinen tunniste |
| Vanhempi | Edellinen tallennus |
| Tekijä ja aika | Kuka ja milloin |
| Viesti | Miksi muutos tehtiin |
| Puu | Tiedostojen tila tallennushetkellä |

Git toimii paikallisesti. Etärepo tarvitaan vasta, kun työ halutaan jakaa. Tämä
on tärkeä ero moneen pilvipalveluun: historia on olemassa myös ilman verkkoa.

Git ei ole sama asia kuin GitHub. GitHub on palvelu, joka isännöi Git-repoja ja
lisää päälle muutosehdotukset, katselmoinnin ja automaation.

## Käytännön esimerkki

```bash
git init
git add .
git commit -m "Ensimmäinen versio"
git log --oneline
```

Nämä neljä komentoa riittävät alkuun: luo repo, valitse sisältö, tallenna ja
katso historia.

## Yleisimmät virhekäsitykset

- **"Git ja GitHub ovat sama asia."** Git on työkalu, GitHub on palvelu.
- **"Git on varmuuskopio."** Se on versiohistoria. Varmuuskopio vaatii erillisen
  kopion ja palautustestin.
- **"Git on vain ohjelmoijille."** Samaa työkalua voi käyttää mihin tahansa
  tiedostoihin, myös tekstiin ja asetuksiin.

## Aiheeseen liittyvät käsitteet

Git liittyy tallennukseen, haaraan ja repoon.

## Lähteet

- Gitin virallinen viite kokoaa komennot.
- Git-kirjan johdanto kuvaa versionhallinnan periaatteen.
