---
id: rpo
lang: fi
title: Palautuspistetavoite
summary: Palautuspistetavoite eli RPO kertoo, kuinka pitkältä ajalta tietoja saa enintään kadota häiriön sattuessa.
status: published
level: intermediate
topics:
  - cloud
synonyms:
  - RPO
  - recovery point objective
  - palautuspistetavoite
related:
  - rto
  - snapshot
sources:
  - title: AWS – Disaster recovery options in the cloud
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - title: NIST – Contingency Planning Guide, SP 800-34
    url: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Palautuspistetavoite kertoo suurimman hyväksyttävän tietohäviön mitattuna
ajassa. Se vastaa kysymykseen: kuinka vanhaan tilaan palaaminen on vielä
hyväksyttävää?

## Selkokielellä

Jos varmuuskopio otetaan kerran vuorokaudessa, pahimmillaan menetetään lähes
vuorokauden työ. Jos se on hyväksyttävää, tavoite on 24 tuntia. Jos ei, kopioita
pitää ottaa useammin.

## Teknisemmin

RPO määritellään liiketoiminnan, ei tekniikan lähtökohdista. Se asettaa vaatimuksen
kopiointitiheydelle ja tietojen siirrolle.

| RPO | Tyypillinen ratkaisu |
| --- | --- |
| 24 h | Yön yli otettava varmuuskopio |
| 1 h | Tunneittain otettava kopio |
| 5 min | Jatkuva lokinsiirto |
| 0 | Synkroninen kahdennus |

Pienempi RPO tarkoittaa enemmän siirtoa, enemmän tallennustilaa ja enemmän
kustannuksia. Siksi tavoite pitää asettaa tietoisesti, ei "mahdollisimman hyväksi".

RPO ei kerro, kuinka nopeasti palvelu palaa. Se on eri asia kuin
palautumisaikatavoite.

## Käytännön esimerkki

Verkkokaupan tilauskanta: jos yön aikana menetetään tunnin tilaukset, asiakkaat
joutuvat tekemään tilauksen uudelleen ja osa ei tee sitä. Tavoite voi olla yksi
tunti. Silloin tarvitaan tunneittainen kopio ja sen palautuksen testaus.

## Yleisimmät virhekäsitykset

- **"RPO on sama kuin RTO."** RPO mittaa tietohäviötä, RTO käyttökatkoa.
- **"Pieni RPO on aina oikea ratkaisu."** Se maksaa. Tavoite pitää suhteuttaa
  menetyksen todelliseen vaikutukseen.
- **"Varmuuskopio riittää."** Vasta testattu palautus osoittaa, että tavoite
  täyttyy.

## Aiheeseen liittyvät käsitteet

Palautuspistetavoite liittyy palautumisaikatavoitteeseen ja tilannekuvaan.

## Lähteet

- AWS:n palautumisohje kuvaa RPO:n ja RTO:n roolin strategian valinnassa.
- NIST:n varautumisohje kuvaa tavoitteiden määrittelyn periaatteet.
