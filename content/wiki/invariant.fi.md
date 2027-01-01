---
id: invariant
lang: fi
title: Aina voimassa oleva ehto
summary: Aina voimassa oleva ehto on sääntö, joka pitää paikkansa jokaisen valmiin tilamuutoksen jälkeen.
status: published
level: advanced
topics:
  - databases
  - programming
synonyms:
  - invariant
  - muuttumaton ehto
  - periaate
related:
  - transaction
  - idempotence
  - assertion
sources:
  - title: PostgreSQL – Constraints
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
  - title: SQLite – Foreign Key Constraints
    url: https://www.sqlite.org/foreignkeys.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Aina voimassa oleva ehto on sääntö, jonka pitää olla totta jokaisen hyväksytyn
tilamuutoksen jälkeen. Se ei ole välttämättä totta kesken tapahtuman.

## Selkokielellä

Kirjanpidossa pätee ehto: veloitukset ja hyvitykset ovat yhtä suuret. Yksittäisen
kirjauksen aikana tase voi hetkellisesti näyttää väärältä, mutta kun kirjaus on
valmis, ehdon pitää täyttyä.

## Teknisemmin

Ehto voidaan varmistaa usealla tasolla:

| Taso | Esimerkki |
| --- | --- |
| Tietokannan rajoite | `CHECK (paikkoja_jaljella >= 0)` |
| Vierasavain | Tilaus viittaa olemassa olevaan asiakkaaseen |
| Tapahtuma | Usean rivin muutos vahvistetaan yhtenä |
| Sovellus | Ennen tallennusta tarkistetaan liiketoimintasääntö |

Ehto kannattaa kirjoittaa näkyviin. Jos sääntö on vain yhdessä funktiossa, se
rikkoutuu helposti, kun toinen polku kirjoittaa samaan tauluun.

Erityisen tärkeää on tunnistaa ehdot, jotka ylittävät rivin rajat. Tietokanta ei
voi estää kahden eri rivin yhteisvaikutusta ilman tapahtumaa tai rajoitetta.

## Käytännön esimerkki

```sql
CREATE TABLE varaus (
  id INTEGER PRIMARY KEY,
  paikkoja INTEGER NOT NULL CHECK (paikkoja >= 0)
);

BEGIN;
UPDATE varaus SET paikkoja = paikkoja - 1 WHERE id = 1 AND paikkoja > 0;
COMMIT;
```

Rajoite estää negatiivisen arvon, ja ehto `paikkoja > 0` estää ylivarauksen.

## Yleisimmät virhekäsitykset

- **"Ehto on vain dokumentaatiota."** Kirjaamaton ehto rikkoutuu huomaamatta.
- **"Ehto pitää tarkistaa vain käyttöliittymässä."** Käyttöliittymä voidaan ohittaa.
  Tarkistus kuuluu sinne, missä tieto muuttuu.
- **"Tietokanta hoitaa kaikki ehdot."** Rivien väliset ehdot vaativat tapahtuman
  tai oman rakenteen.

## Aiheeseen liittyvät käsitteet

Ehto liittyy tietokantatapahtumaan, idempotenssiin ja testiväitteeseen.

## Lähteet

- PostgreSQL:n rajoiteohje kuvaa `CHECK`- ja vierasavainrajoitteet.
- SQLiten vierasavainohje kuvaa viite-eheyden toteutuksen.
