---
id: idempotence
lang: fi
title: Idempotenssi
summary: Idempotenssi tarkoittaa, että saman pyynnön uusiminen ei enää muuta lopputilaa ensimmäisen käsittelyn jälkeen.
status: published
level: advanced
topics:
  - databases
  - programming
synonyms:
  - idempotence
  - idempotentti
  - toistettavuus
related:
  - transaction
  - invariant
  - optimistic-concurrency
sources:
  - title: RFC 9110 – HTTP Semantics, idempotent methods
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - title: PostgreSQL – Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Idempotentti toimenpide tuottaa saman lopputilan, vaikka se suoritettaisiin
useammin kuin kerran. Tärkeää on lopputila, ei se, montako kertaa työ tehtiin.

## Selkokielellä

Hissin nappi on idempotentti: painat sitä kerran tai viisi kertaa, hissi tulee
silti kerran. Tilisiirto ei ole: jos painat "siirrä 20 euroa" viisi kertaa,
rahaa lähtee sata euroa.

## Teknisemmin

HTTP:ssä `GET`, `PUT` ja `DELETE` ovat määritelmällisesti idempotentteja, `POST`
ei. Tämä ei tarkoita, että palvelin toteuttaisi ne oikein. Se tarkoittaa, että
protokolla olettaa niin.

Käytännön toteutus:

| Keino | Miten |
| --- | --- |
| Yksilöllinen pyyntötunnus | Sama tunnus käsitellään vain kerran |
| Luonnollinen avain | `INSERT ... ON CONFLICT DO NOTHING` |
| Tilakone | Siirtymä sallitaan vain tietystä tilasta |
| Versiotarkistus | Päivitys vain odotetulla versiolla |

Idempotenssi on välttämätön, kun verkko voi katketa kesken pyynnön. Jos asiakas
ei saa vastausta, se yrittää uudelleen. Ilman idempotenssia uusinta voi tehdä
työn kahdesti.

## Käytännön esimerkki

```sql
INSERT INTO tilaus (tunnus, asiakas, summa)
VALUES ('T-2027-0001', 42, 20.00)
ON CONFLICT (tunnus) DO NOTHING;
```

Sama komento voidaan ajaa kymmenen kertaa. Tilauksia syntyy yksi.

Vastaavasti peruutus kannattaa toteuttaa tilasiirtymänä: peruutus onnistuu vain,
jos tilaus on tilassa `vahvistettu`. Toinen peruutus ei muuta mitään.

## Yleisimmät virhekäsitykset

- **"Idempotentti tarkoittaa samaa tulosta."** Se tarkoittaa samaa lopputilaa.
  Vastauksen sisältö voi vaihdella.
- **"POST on aina turvallinen uusia."** Ei ole. Uusinta voi luoda toisen tilauksen.
- **"Tietokanta hoitaa idempotenssin."** Vain jos avain ja rajoite on määritelty.

## Aiheeseen liittyvät käsitteet

Idempotenssi liittyy tietokantatapahtumaan, aina voimassa olevaan ehtoon ja
optimistiseen samanaikaisuuden hallintaan.

## Lähteet

- RFC 9110 määrittelee idempotentit metodit.
- PostgreSQL:n tapahtumaohje kuvaa tapahtuman ja vahvistuksen.
