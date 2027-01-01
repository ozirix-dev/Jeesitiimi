---
id: commit
lang: fi
title: Git-tallennus
summary: Git-tallennus on nimetty piste projektin historiassa. Tiedoston tallentaminen editorissa ei vielä tee tallennusta.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - commit
  - tallennus
  - versio
related:
  - merge-commit
  - merge-base
  - staging-area
sources:
  - title: Git – git-commit documentation
    url: https://git-scm.com/docs/git-commit
  - title: Git – Git Basics, recording changes
    url: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Git-tallennus on pysyvä merkintä projektin historiassa. Se tallentaa valitun
sisällön, tekijän, ajan ja viestin, ja siihen voi palata myöhemmin.

## Selkokielellä

Tallennus on kuin valokuva projektista tietyllä hetkellä. Editorin
tallennusnappi kirjoittaa tiedoston levylle, mutta ei ota valokuvaa. Valokuvan
ottaa `git commit`.

## Teknisemmin

Tallennus syntyy kolmessa vaiheessa:

1. **Työkansio.** Muokkaat tiedostoa. Muutos on olemassa, mutta ei vielä
   valittuna.
2. **Valmistelualue.** `git add` siirtää valitut muutokset seuraavaan
   tallennukseen.
3. **Tallennus.** `git commit` lukitsee valitun sisällön historiaan.

Tallennuksella on yksilöllinen tiiviste, vanhempi (tai useampi), tekijä,
aikaleima ja viesti. Viestin pitäisi kertoa, miksi muutos tehtiin, ei pelkästään
mitä tiedostoja muutettiin.

Hyvä viesti on lyhyt ja perusteltu:

```text
Korjaa ulkoisen levyn tunnistus Windows 11:ssä

Vanha ohje kehotti alustamaan levyn, mikä olisi tuhonnut tiedostot.
Uusi ohje tarkistaa levykirjaimen ja kaapelin ennen muita vaiheita.
```

## Käytännön esimerkki

```bash
git status
git diff
git add ohje.md
git diff --cached
git commit -m "Täsmennä levyn tarkistusjärjestys"
```

`git diff --cached` on tärkeä: se näyttää täsmälleen sen, mikä on menossa
tallennukseen. Ilman sitä mukaan voi livahtaa tiedosto, jota ei ollut tarkoitus
julkaista.

## Yleisimmät virhekäsitykset

- **"Tiedoston tallentaminen on sama kuin commit."** Editorin tallennus ei
  kosketa Git-historiaa.
- **"Tallennuksen voi muuttaa jälkikäteen vapaasti."** Teknisesti voi, mutta
  jaetussa historiassa se rikkoo muiden työn.
- **"Viesti on merkityksetön."** Viesti on ainoa selitys, joka säilyy vuosia.

## Aiheeseen liittyvät käsitteet

Tallennus liittyy yhdistämistallennukseen, yhteiseen kantaan ja
valmistelualueeseen.

## Lähteet

- Gitin `git-commit`-dokumentaatio kuvaa komennon ja sen vaihtoehdot.
- Git-kirjan luku kuvaa muutosten tallentamisen vaiheet.
