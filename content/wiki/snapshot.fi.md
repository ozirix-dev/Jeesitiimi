---
id: snapshot
lang: fi
title: Tilannekuva
summary: Tilannekuva on kopio tiedoista tietyllä hetkellä. Se mahdollistaa palautuksen, mutta ei yksinään takaa, että kopio on ehjä.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - snapshot
  - tilannevedos
  - hetkellinen kopio
related:
  - baseline
  - rpo
  - rto
sources:
  - title: SQLite – Online Backup API
    url: https://www.sqlite.org/backup.html
  - title: AWS – Disaster recovery options in the cloud
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tilannekuva on kopio tiedoista tai järjestelmän tilasta tietyllä hetkellä. Sen
avulla järjestelmä voidaan palauttaa siihen hetkeen.

## Selkokielellä

Tilannekuva on kuin valokuva huoneesta ennen muuttoa. Kuvasta näkee, mitä
huoneessa oli. Se ei kuitenkaan kerro, oliko jokin esine jo rikki kuvanottohetkellä.

## Teknisemmin

Tilannekuvia on eri tasoja:

| Taso | Esimerkki |
| --- | --- |
| Tiedosto | Yksittäisen tiedoston kopio |
| Tietokanta | Johdonmukainen kopio kantatapahtuman aikana |
| Levy | Lohkotason tilannekuva |
| Koko järjestelmä | Levy, asetukset ja kokoonpano |

Tärkeä ero: tilannekuva tallentaa tilan, mutta ei välttämättä sovelluksen
johdonmukaisuutta. Jos tietokantaan kirjoitetaan kopioinnin aikana, kopio voi
sisältää puolikkaan tapahtuman. Siksi tietokannan tilannekuva otetaan kannan
omalla menetelmällä tai kirjoitukset pysäytetään.

Tilannekuva ei ole varmuuskopio, jos se sijaitsee samalla levyllä kuin alkuperäinen.

## Käytännön esimerkki

```bash
sqlite3 varaus.db ".backup 'varaus-2027-01-01.db'"
sqlite3 "varaus-2027-01-01.db" "PRAGMA integrity_check;"
```

Toinen komento tarkistaa, että kopio on ehjä. Ilman tarkistusta kopio on vain
oletus.

## Yleisimmät virhekäsitykset

- **"Tilannekuva on varmuuskopio."** Vasta kun kopio on eri laitteella ja sen
  palautus on testattu, se toimii varmuuskopiona.
- **"Tilannekuva on aina johdonmukainen."** Riippuu siitä, miten se otettiin.
- **"Vanha tilannekuva on hyödytön."** Se voi olla ainoa todiste siitä, miltä
  tila näytti ennen ongelmaa.

## Aiheeseen liittyvät käsitteet

Tilannekuva liittyy vertailuversioon, palautuspistetavoitteeseen ja
palautumisaikatavoitteeseen.

## Lähteet

- SQLiten varmuuskopiointirajapinta kuvaa johdonmukaisen kopion ottamisen.
- AWS:n palautumisohje kuvaa tilannekuvien roolin palautumisstrategiassa.
