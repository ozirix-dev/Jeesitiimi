---
id: rollback
lang: fi
title: Palautus
summary: Palautus ottaa aiemman toimivan julkaisun uudelleen käyttöön. Lähdekoodi pitää tarkistaa erikseen.
status: published
level: intermediate
topics:
  - cloud
synonyms:
  - rollback
  - palautus
  - takaisinrullaus
related:
  - deploy
  - rto
  - artifact
sources:
  - title: Martin Fowler – BlueGreenDeployment
    url: https://martinfowler.com/bliki/BlueGreenDeployment.html
  - title: GitHub – Deploying with GitHub Actions
    url: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Palautus tarkoittaa siirtymistä takaisin aiempaan toimivaan versioon. Se on
toimenpide, ei pelkkä komento.

## Selkokielellä

Palautus on kuin peruutus askel kapealla polulla. Se vie takaisin turvallisempaan
kohtaan, mutta ei korjaa sitä, miksi polku petti.

## Teknisemmin

Palautustavat:

| Tapa | Nopeus | Huomio |
| --- | --- | --- |
| Edellisen julkaisun osoittaminen | Sekunteja | Vaatii, että vanha versio on saatavilla |
| Aiemman koontituotoksen julkaisu | Minuutteja | Vaatii tallennetun tuotoksen |
| Git-revision uudelleenjulkaisu | Minuutteja | Vaatii uuden koontiajon |
| Tietokannan palautus | Vaihtelee | Voi menettää tietoa |

Kaksi asiaa pitää erottaa:

1. **Sovelluksen palautus.** Vanha koodi otetaan käyttöön.
2. **Tietojen palautus.** Tietokanta palautetaan aiempaan tilaan.

Jos palautetaan vain sovellus, mutta tietokanta on jo muuttunut uuden version
mukaiseksi, vanha koodi voi rikkoutua. Siksi palautussuunnitelma kattaa molemmat.

Palautus pitää harjoitella. Harjoittelematon palautus kestää yleensä kauemmin kuin
suunniteltu ja epäonnistuu todennäköisemmin.

## Käytännön esimerkki

```bash
git log --oneline -5
# valitse viimeisin toimiva revisio
```

Cloudflare Pagesissa aiemman julkaisun voi ottaa käyttöön hallintapaneelista.
Tärkeää on, että vanha julkaisu on edelleen tallessa.

## Yleisimmät virhekäsitykset

- **"Palautus korjaa juurisyyn."** Ei korjaa. Se palauttaa toimintakyvyn.
- **"Palautus on aina mahdollista."** Vain jos vanha versio on tallessa ja
  palautettavissa.
- **"Palautus on riskitön."** Tietokannan muutokset ja välimuisti voivat tehdä
  siitä riskialttiin.

## Aiheeseen liittyvät käsitteet

Palautus liittyy julkaisuun, palautumisaikatavoitteeseen ja koontituotokseen.

## Lähteet

- Fowlerin artikkeli kuvaa sinivihreän julkaisun ja palautuksen periaatteen.
- GitHubin ohje kuvaa julkaisujen hallinnan.
