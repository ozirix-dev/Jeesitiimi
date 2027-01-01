---
id: save
lang: fi
title: Tallenna
summary: Tallentaminen kirjoittaa editorin muutokset tiedostoon. Se ei ole sama asia kuin Git-tallennus.
status: published
level: beginner
topics:
  - windows-linux-macos
synonyms:
  - save
  - tallenna
  - kirjoita tiedostoon
related:
  - commit
  - file-extension
sources:
  - title: "MDN – HTML: HyperText Markup Language"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML
  - title: Git – git-commit documentation
    url: https://git-scm.com/docs/git-commit
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tallentaminen kirjoittaa editorin muutokset tiedostoon levyllä. Se on
käyttöjärjestelmän toiminto, ei versionhallinnan toiminto.

## Selkokielellä

Tallenna on kuin kirjoittaisit muistiinpanon paperille. Git-tallennus on kuin
valokuvaisit paperin ja laittaisit kuvan arkistoon. Paperi voi muuttua, mutta kuva
säilyy.

## Teknisemmin

Kaksi eri asiaa:

| Toiminto | Mihin vaikuttaa |
| --- | --- |
| Tallenna (`Ctrl+S`) | Tiedosto levyllä |
| Git-tallennus (`git commit`) | Projektin historia |

Kun tallennat, tiedosto muuttuu mutta Git ei tiedä siitä vielä mitään. `git status`
näyttää muuttuneet tiedostot.

Automaattinen tallennus voi myös hämätä. Editori voi tallentaa taustalla, jolloin
tiedosto on jo muuttunut ilman, että käyttäjä painoi mitään.

Tärkeä varotoimi: ennen suurta muutosta tallenna ja tee Git-tallennus. Silloin
paluu onnistuu, jos muutos epäonnistuu.

## Käytännön esimerkki

```bash
git status
git diff
git add ohje.md
git commit -m "Täsmennä levyn tarkistusjärjestys"
```

`git status` kertoo, mitkä tiedostot on tallennettu levyllä mutta ei vielä
tallennettu Gitiin.

## Yleisimmät virhekäsitykset

- **"Tallenna ja commit ovat sama asia."** Eivät ole. Ensimmäinen kirjoittaa
  tiedoston, toinen tallentaa historian.
- **"Editorin automaattinen tallennus riittää."** Se ei tallenna Gitiin.
- **"Tallennettu tiedosto on turvassa."** Se on levyllä. Varmuuskopio on eri asia.

## Aiheeseen liittyvät käsitteet

Tallentaminen liittyy Git-tallennukseen ja tiedostopäätteeseen.

## Lähteet

- Microsoftin ohje kuvaa asiakirjan tallentamisen.
- Gitin `git-commit`-dokumentaatio kuvaa historiaan tallentamisen.
