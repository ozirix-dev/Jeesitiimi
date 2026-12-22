---
lang: fi
id: gate-approval
slug: hyvaksynta
title: "Sido hyväksyntä versioon"
goal: "Erotat testien läpäisyn ihmisen antamasta julkaisuluvasta."
status: published
check:
  prompt: "Mitä needs yksin ilmaisee tässä luonnoksessa?"
  answer: 2
  options:
    - ["Kenen pitää hyväksyä julkaisu.","Hyväksyjät kuuluvat ympäristön sääntöihin."]
    - ["Paketin sisällön aitouden.","Työn riippuvuus ei vertaa pakettien sisältöjä."]
    - ["Mistä aiemmasta työstä työ riippuu.","Riippuvuus ohjaa töiden suoritusjärjestystä."]
---

## Harjoitus

Korvaa kolmas TODO. Jos approved poikkeaa ehdokkaasta, palauta `BLOCK approval` ennen käyttöönoton jälkeistä havaintoa. Tutki erityisesti order-tapauksen kahta muutosta.

Piirrä vastaava GitHub Actions -työnkulku paperille. Merkitse testit, esikatselu ja julkaisu erillisiksi töiksi, kirjoita kullekin riippuvuudet ja merkitse kohta, jossa ympäristön hyväksyntä tarvitaan. Älä yhdistä simulaatiota oikeaan ympäristöön.

## Tarkista tulos

Yhdeksän tapausta läpäisee. Kerro, miksi order ei saa pyytää palautusta. Erota riippuvuus ja hyväksyntä toisistaan.

<details><summary>Vertaa malliratkaisuun</summary><p>Esikatselu edellyttää testejä ja julkaisu esikatselua. GitHub Actionsin needs määrittää töiden riippuvuuden. Julkaisuympäristön hyväksyntä määritetään erikseen. Ilman lupaa käyttöönottoa ei tapahtunut, joten sen jälkeistä havaintoa ei käytetä.</p></details>

[Lue lisää · docs.github.com](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
