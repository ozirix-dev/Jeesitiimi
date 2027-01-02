---
id: merge-commit
lang: fi
title: Yhdistämistallennus
summary: Yhdistämistallennuksella on vähintään kaksi vanhempaa, tavallisesti kaksi. Se yhdistää haarojen historiat.
status: published
level: intermediate
topics:
  - git-github
synonyms:
  - merge commit
  - yhdistämiscommit
  - yhdistävä tallennus
related:
  - merge-base
  - merge-conflict
  - commit
sources:
  - title: Git – git-merge documentation
    url: https://git-scm.com/docs/git-merge
  - title: Git – git-commit documentation
    url: https://git-scm.com/docs/git-commit
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Yhdistämistallennus on Git-tallennus, jolla on useampi kuin yksi vanhempi.
Tavallisesti niitä on kaksi: kohdehaaran kärki ja yhdistettävän haaran kärki.

## Selkokielellä

Tavallinen tallennus kertoo "tein tämän edellisen perusteella". Yhdistämistallennus
kertoo "yhdistin nämä kaksi työtä". Se on kuitti siitä, että kaksi erillistä
historiaa kohtasivat tietyssä pisteessä.

## Teknisemmin

Kun Git yhdistää kaksi haaraa ilman fast-forwardia, se luo uuden tallennuksen,
jolla on kaksi vanhempaa:

```text
A --- B --- C ------- M   (main)
       \             /
        D --- E --- F     (feature)
```

Tallennuksessa `M` on kaksi vanhempaa: `C` ja `F`. Tämän ansiosta historia
säilyttää tiedon siitä, mitkä muutokset tulivat mistäkin haarasta.

Yhdistämistallennus on hyödyllinen, kun halutaan säilyttää haarojen rakenne.
Se voidaan myös välttää:

| Tapa | Lopputulos |
| --- | --- |
| `git merge` | Fast-forward, jos mahdollista. Eriytyneet haarat vaativat yhdistämistallennuksen. |
| `git merge --ff-only` | Vain suora eteenpäin siirtyminen |
| `git rebase` | Lineaarinen historia ilman yhdistämistallennusta |
| `git merge --squash` | Valmistelee muutokset. Tee erikseen `git commit`, jolloin tallennuksella on yksi vanhempi. |

Valinta ei ole makuasia: se vaikuttaa siihen, miten historiaa voi myöhemmin
tutkia ja palauttaa.

## Käytännön esimerkki

```bash
git switch main
git merge --no-ff feature/laskuri -m "Yhdistä laskurin korjaus"
git log --oneline --graph -5
```

`--no-ff` pakottaa yhdistämistallennuksen myös silloin, kun fast-forward olisi
mahdollinen. Tämä auttaa hahmottamaan, että kyseessä oli erillinen työkokonaisuus.

## Yleisimmät virhekäsitykset

- **"Yhdistämistallennus sisältää kaikki muutokset uudelleen."** Se ei kopioi
  muutoksia. Se tallentaa yhdistetyn tilan ja viittaa vanhempiinsa.
- **"Yhdistäminen ja rebase tuottavat saman historian."** Ne tuottavat eri
  rakenteen, vaikka tiedostojen lopputila olisi sama.
- **"Yhdistämistallennus on aina parempi."** Pitkäikäisessä haarassa se auttaa,
  mutta tiheä yhdistely voi tehdä historiasta vaikealukuisen.

## Aiheeseen liittyvät käsitteet

Yhdistämistallennus liittyy yhteiseen kantaan ja ristiriitojen ratkaisemiseen.

## Lähteet

- Gitin `git-merge`-dokumentaatio kuvaa yhdistämisen ja sen vaihtoehdot.
- Gitin `git-commit`-dokumentaatio kuvaa tallennuksen ja vanhempien rakenteen.
