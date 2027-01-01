---
id: rto
lang: fi
title: Palautumisaikatavoite
summary: Palautumisaikatavoite eli RTO kertoo, kuinka nopeasti palvelun pitää olla jälleen käytössä häiriön jälkeen.
status: published
level: intermediate
topics:
  - cloud
synonyms:
  - RTO
  - recovery time objective
  - palautumisaikatavoite
related:
  - rpo
  - snapshot
  - rollback
sources:
  - title: AWS – Disaster recovery options in the cloud
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - title: NIST – Contingency Planning Guide, SP 800-34
    url: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Palautumisaikatavoite kertoo suurimman hyväksyttävän käyttökatkon. Se vastaa
kysymykseen: kuinka kauan palvelu saa olla poissa käytöstä?

## Selkokielellä

Jos kauppa sanoo, että verkkokauppa saa olla alhaalla enintään kaksi tuntia,
tavoite on kaksi tuntia. Silloin palautuksen pitää olla harjoiteltu ja mitattu,
ei arvattu.

## Teknisemmin

RTO asettaa vaatimukset palautuksen nopeudelle. Se vaikuttaa siihen, millainen
arkkitehtuuri tarvitaan:

| RTO | Tyypillinen ratkaisu |
| --- | --- |
| Vuorokausia | Palautus varmuuskopiosta käsin |
| Tunteja | Automatisoitu palautus, valmiit kuvat |
| Minuutteja | Lämmin varajärjestelmä |
| Sekunteja | Aktiivinen kahdennus |

RTO mitataan todellisesta häiriön havaitsemisesta siihen hetkeen, kun palvelu
toimii hyväksytyllä tasolla. Pelkkä prosessin käynnistyminen ei riitä, jos
käyttäjät eivät voi tehdä sitä, mitä varten palvelu on olemassa.

Tavoite pitää testata. Harjoittelematon palautus kestää yleensä kauemmin kuin
suunniteltu.

## Käytännön esimerkki

```bash
# Mitataan palautus erilliseen ympäristöön
time sqlite3 uusi.db ".restore 'varaus-2027-01-01.db'"
time sqlite3 uusi.db "PRAGMA integrity_check;"
```

Mittaus kertoo todellisen keston. Jos tulos ylittää tavoitteen, joko tavoite tai
menetelmä on väärä.

## Yleisimmät virhekäsitykset

- **"RTO tarkoittaa vian korjaamisen kestoa."** Se tarkoittaa palvelun palauttamista,
  ei juurisyyn korjaamista.
- **"Nopea käynnistys riittää."** Palvelun pitää toimia oikein, ei vain käynnistyä.
- **"RTO on tekninen asia."** Se on liiketoimintapäätös, joka ohjaa tekniikkaa.

## Aiheeseen liittyvät käsitteet

Palautumisaikatavoite liittyy palautuspistetavoitteeseen, tilannekuvaan ja
palautukseen.

## Lähteet

- AWS:n palautumisohje kuvaa RTO:n roolin strategian valinnassa.
- NIST:n varautumisohje kuvaa tavoitteiden määrittelyn periaatteet.
