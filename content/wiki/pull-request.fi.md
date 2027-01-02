---
id: pull-request
lang: fi
title: Muutosehdotus
summary: Muutosehdotus eli pull request pyytää toisen tarkistamaan haaran muutokset ennen niiden yhdistämistä kohdehaaraan.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - pull request
  - PR
  - muutospyyntö
related:
  - commit
  - diff
  - merge-conflict
sources:
  - title: GitHub – About pull requests
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
  - title: GitHub – About branches
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
  - title: GitHub – Draft pull requests
    url: https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/changing-the-stage-of-a-pull-request
reviewedAt: 2027-01-02
---

## Lyhyt määritelmä

Muutosehdotus on pyyntö yhdistää haaran muutokset kohdehaaraan. Se näyttää
muutosvertailun, kerää keskustelun ja tallentaa päätöksen.

## Selkokielellä

Muutosehdotus on kuin tarjous, joka jätetään pöydälle arvioitavaksi. Kukaan ei
hyväksy sitä sokkona: vertailu näyttää, mikä muuttuu, ja keskustelu kertoo,
miksi.

## Teknisemmin

Muutosehdotuksella on aina kaksi haaraa:

| Rooli | Merkitys |
| --- | --- |
| Lähdehaara | Sisältää ehdotetut muutokset |
| Kohdehaara | Haara, johon muutokset on tarkoitus yhdistää |

Ehdotus näyttää:

- **Muutosvertailun.** Mitä rivejä lisättiin ja poistettiin.
- **Tallennukset.** Mitkä Git-tallennukset haara toi mukanaan.
- **Tarkistukset.** Automaattiset testit ja niiden tulokset.
- **Keskustelun.** Katselmoinnin huomiot ja vastaukset.

Hyvä muutosehdotus on rajattu: yksi tarkoitus, perusteltu kuvaus ja tarvittavat
testit. Suuri ehdotus, jossa on monta eri asiaa, on vaikea katselmoida ja
vaikea palauttaa.

Muutosehdotus ei ole sama asia kuin yhdistäminen. Ehdotus voi odottaa kauan,
ja sen sisältö voi muuttua ennen päätöstä.

## Käytännön esimerkki

```bash
git switch -c korjaus/levyohje
# tee muutokset
git add ohje.md
git commit -m "Täsmennä levyn tarkistusjärjestys"
git push -u origin korjaus/levyohje
gh pr create --draft --title "Täsmennä levyn tarkistusjärjestys" --body "..."
```

Draft-tilassa olevaa PR:ää ei voi yhdistää. Pitkäikäiseen suunnitteluluonnokseen
voi lisätä otsikon **🔒 NEVER MERGE**. Otsikko ei yksin estä yhdistämistä,
joten pidä PR Draft-tilassa äläkä vaihda sitä Ready-tilaan. Vie hyväksytyt
muutokset erillisessä PR:ssä. Katso [main-haaran suojaus](/articles/github-main-branch-protection)
ja [GitHub Pro -vertailu](/articles/github-pro).

## Yleisimmät virhekäsitykset

- **"Muutosehdotus julkaisee muutoksen."** Se ehdottaa. Julkaisu on erillinen
  toimenpide.
- **"Vihreä CI tarkoittaa valmista."** Testit voivat kattaa vain osan
  vaatimuksista.
- **"Kuvaus on muodollisuus."** Kuvaus kertoo tarkoituksen, jota vertailu ei
  kerro.

## Aiheeseen liittyvät käsitteet

Muutosehdotus liittyy tallennukseen, muutosvertailuun ja ristiriitojen
ratkaisemiseen.

## Lähteet

- GitHubin muutosehdotusten ohje kuvaa elinkaaren ja roolit.
- GitHubin haarojen ohje selittää lähde- ja kohdehaaran.
