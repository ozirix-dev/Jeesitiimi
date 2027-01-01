---
id: parameter
lang: fi
title: Parametri
summary: Parametri on kyselyn paikkamerkkiin erikseen sidottava arvo. Se erottaa käskyn rakenteen ja datan toisistaan.
status: published
level: advanced
topics:
  - databases
  - security-privacy
synonyms:
  - parameter
  - parametri
  - sidottu arvo
related:
  - transaction
  - validation
  - invariant
sources:
  - title: OWASP – SQL Injection Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
  - title: PostgreSQL – PREPARE
    url: https://www.postgresql.org/docs/current/sql-prepare.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Parametri on arvo, joka sidotaan kyselyn paikkamerkkiin suorituksen yhteydessä.
Kyselyn rakenne pysyy samana, vain arvo vaihtuu.

## Selkokielellä

Parametri on kuin lomakkeen ruutu. Lomake itsessään on painettu, mutta ruutuun
kirjoitetaan eri asia joka kerta. Kirjoitus ei muuta lomakkeen rakennetta.

## Teknisemmin

```ts
await db.query("SELECT * FROM tilaus WHERE asiakas = $1", [asiakasId]);
```

Vaihtoehto, jota ei pidä käyttää:

```ts
await db.query("SELECT * FROM tilaus WHERE asiakas = '" + asiakasId + "'");
```

Jälkimmäinen yhdistää datan komentoon. Jos arvo sisältää lainausmerkin ja
SQL-lauseen, kyselyn merkitys muuttuu. Tämä on SQL-injektio.

Parametrisointi auttaa myös suorituskyvyssä: tietokanta voi käyttää samaa
kyselysuunnitelmaa uudelleen.

Tärkeä rajoitus: parametri ei korvaa kaikkea. Taulukon nimeä tai saraketta ei voi
yleensä sitoa parametrina. Sellaiset valinnat pitää tehdä valkoisesta listasta.

## Käytännön esimerkki

```sql
PREPARE hae_tilaus (int) AS
  SELECT * FROM tilaus WHERE asiakas = $1;
EXECUTE hae_tilaus(42);
```

Sama valmisteltu kysely toimii kaikilla asiakastunnuksilla ilman, että komentoa
rakennetaan uudelleen merkkijonoksi.

## Yleisimmät virhekäsitykset

- **"Parametri on vain mukavampi tapa kirjoittaa."** Se on turvallisuusraja.
- **"Parametrisointi hidastaa."** Yleensä päinvastoin välimuistin ansiosta.
- **"Parametri estää kaikki hyökkäykset."** Se estää injektion, mutta ei
  esimerkiksi puutteellista käyttöoikeustarkistusta.

## Aiheeseen liittyvät käsitteet

Parametri liittyy tietokantatapahtumaan, kelpoisuuden tarkistukseen ja aina
voimassa olevaan ehtoon.

## Lähteet

- OWASP:n ohje kuvaa parametrisoinnin ja injektion eston.
- PostgreSQL:n `PREPARE`-ohje kuvaa valmistellut kyselyt.
