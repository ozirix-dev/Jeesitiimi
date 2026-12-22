---
lang: fi
id: scope
slug: rajaus
title: "Rajaa katselmointi"
goal: "Tunnista muutosehdotuksen kohde, vertailtava versio ja hyväksymisehdot ennen koodin lukemista."
status: published
check:
  prompt: "Miksi merkitset tunnisteen a42c101 muistiin?"
  answer: 2
  options:
    - ["Se kertoo, kuka muutoksen hyväksyi","Tunniste yksilöi tallennuksen. Se ei sisällä katselmointipäätöstä."]
    - ["Se määrää kohdehaaran","Base-valinta määrää kohdehaaran."]
    - ["Se sitoo havainnon tarkistettuun versioon","Sama muutosehdotus voi saada myöhemmin uusia tallennuksia."]
---

## Saat muutosehdotuksen numero 42

Tämä on simulaatio. Katselmoit retkisivun muutoksen. Harjoitus ei tarvitse GitHub-tiliä. Älä lähetä palautetta oikeaan projektiin.

- **Base** on main. Siihen muutosta ehdotetaan.
- **Head** on link-label. Sen viimeisin tallennus on **a42c101**.
- Tekijä haluaa vaihtaa linkin tekstin sanoista *Katso kohde* sanoihin *Avaa reitti*.
- Aiemmin jaettu osoite **#kohde** ja kohdeotsikko pitää säilyttää. Muita tiedostoja ei ole tarkoitus muuttaa.

## Kirjoita hyväksymisehdot

Kirjoita kolme havaintoa, jotka vaadit ennen hyväksyntää. Nimeä myös tiedosto, jonka odotat näkeväsi. Tässä esimerkissä sivu on yhdessä index.html-tiedostossa.

GitHubin [haaravertailu](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-comparing-branches-in-pull-requests) auttaa erottamaan ehdotetun muutoksen kohdehaaran nykyisestä sisällöstä.

## Tarkista rajaus

Pystytkö osoittamaan, kumpaan haaraan korjaus pitäisi lisätä ennen yhdistämistä?

<details><summary>Vertaa malliratkaisuun</summary><p>Tekstinä näkyy Avaa reitti, napsautus vie alkuperäiseen otsikkoon ja vanha #kohde-osoite toimii. Muutoksia odotetaan vain tiedostossa index.html. Korjaus kuuluu link-label-haaraan.</p></details>
