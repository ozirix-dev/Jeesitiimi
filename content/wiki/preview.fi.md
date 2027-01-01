---
id: preview
lang: fi
title: Esikatselu
summary: Esikatselu on erillinen osoite kokeiluversiolle. Se voi olla julkinen, joten varsinainen osoite pitää tarkistaa erikseen.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - preview
  - esikatselu
  - kokeiluversio
related:
  - deploy
  - rollback
  - cd
sources:
  - title: Cloudflare Pages – Preview deployments
    url: https://developers.cloudflare.com/pages/configuration/preview-deployments/
  - title: GitHub – REST API, deployments
    url: https://docs.github.com/en/rest/deployments/deployments
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Esikatselu on erillinen julkaisu, jolla on oma osoite. Sen avulla muutos voidaan
tarkistaa ennen kuin se korvaa varsinaisen sivuston.

## Selkokielellä

Esikatselu on kuin harjoitusnäytös ennen ensi-iltaa. Yleisö voi katsoa, mutta
lipunmyynti ei ole vielä auki.

## Teknisemmin

Esikatselu syntyy yleensä automaattisesti:

| Palvelu | Esikatselun lähde |
| --- | --- |
| Cloudflare Pages | Muutosehdotuksen haara |
| GitHub Pages | Erillinen ympäristö |
| Oma palvelin | Erillinen aliverkkotunnus |

Tärkeitä huomioita:

- **Osoite on julkinen.** Sitä ei voi pitää salaisena.
- **Ympäristö eroaa tuotannosta.** Ympäristömuuttujat, tietokanta ja välimuisti
  voivat poiketa.
- **Esikatselu ei ole hyväksyntä.** Se on tarkistusvaihe.

Esikatselun osoite on tarkoitettu väliaikaiseksi. Jos se jaetaan eteenpäin, se
voi jäädä elämään omaa elämäänsä.

## Käytännön esimerkki

```bash
gh pr view 19 --json comments --jq '.comments[].body' | Select-String "Preview URL"
```

Kommentista löytyy esikatselun osoite. Vertaa sitä tuotannon osoitteeseen: sama
sivu, eri ympäristö.

## Yleisimmät virhekäsitykset

- **"Esikatselu on yksityinen."** Yleensä ei ole.
- **"Esikatselussa toimiva toimii tuotannossa."** Ympäristö voi erota.
- **"Esikatselu korvaa tuotannon."** Ei korvaa. Se on erillinen julkaisu.

## Aiheeseen liittyvät käsitteet

Esikatselu liittyy julkaisuun, palautukseen ja jatkuvaan toimitukseen.

## Lähteet

- Cloudflaren ohje kuvaa esikatselujulkaisut.
- GitHubin ohje kuvaa ympäristöt ja niiden erottamisen.
