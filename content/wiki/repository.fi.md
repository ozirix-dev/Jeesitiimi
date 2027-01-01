---
id: repository
lang: fi
title: Repo
summary: Repo on projektin tiedostot ja niiden koko versiohistoria. Se voi sijaita paikallisesti, etärepossa tai molemmissa.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - repository
  - repo
  - tietovarasto
related:
  - git
  - remote
  - branch
sources:
  - title: Git – gitglossary, repository
    url: https://git-scm.com/docs/gitglossary
  - title: GitHub – About repositories
    url: https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Repo on projektin tiedostot ja niiden versiohistoria. Se sisältää tallennukset,
haarat ja asetukset.

## Selkokielellä

Repo on kuin kansio, jolla on muisti. Kansio näyttää nykyisen tilan, mutta repo
muistaa myös, mitä siellä oli aiemmin ja miksi.

## Teknisemmin

Repo koostuu kahdesta osasta:

| Osa | Sisältö |
| --- | --- |
| Työkansio | Tiedostot sellaisina kuin ne näkyvät |
| `.git`-hakemisto | Historia, haarat, asetukset |

Tavallisia tilanteita:

| Tilanne | Merkitys |
| --- | --- |
| Paikallinen repo | Vain omalla koneella |
| Etärepo | Palvelussa, esimerkiksi GitHubissa |
| Klooni | Paikallinen kopio etäreposta |
| Haarukka (fork) | Kopio toisen käyttäjän repossa |

Klooni ja haarukka eroavat: klooni on paikallinen kopio, haarukka on palvelimen
puolella oleva kopio, johon voi tehdä muutosehdotuksia alkuperäiseen repoon.

Repo voi olla yksityinen tai julkinen. Julkiseen repoon ei pidä tallentaa
salaisuuksia, koska historiaan tallennettu arvo on vaikea poistaa kokonaan.

## Käytännön esimerkki

```bash
git clone https://github.com/ozirix-dev/Jeesitiimi.git
cd Jeesitiimi
git status
```

Nämä komennot luovat paikallisen kloonin ja näyttävät sen tilan.

## Yleisimmät virhekäsitykset

- **"Repo on sama kuin kansio."** Kansio on tiedostot. Repo sisältää historian.
- **"Julkisesta reposta voi poistaa tiedoston."** Historiaan jää merkintä.
- **"Klooni ja haarukka ovat sama."** Klooni on paikallinen, haarukka palvelimella.

## Aiheeseen liittyvät käsitteet

Repo liittyy Gitiin, etärepoon ja haaraan.

## Lähteet

- Gitin sanasto määrittelee repon käsitteen.
- GitHubin ohje kuvaa repot ja niiden hallinnan.
