---
id: optimistic-concurrency
lang: fi
title: Optimistinen samanaikaisuuden hallinta
summary: Optimistinen samanaikaisuuden hallinta hyväksyy kirjoituksen vain, jos tieto ei ole muuttunut sen lukemisen jälkeen.
status: published
level: advanced
topics:
  - databases
  - programming
synonyms:
  - optimistic concurrency
  - optimistinen lukitus
  - version check
related:
  - transaction
  - invariant
  - idempotence
sources:
  - title: PostgreSQL – Transaction Isolation
    url: https://www.postgresql.org/docs/current/transaction-iso.html
  - title: RFC 9110 – HTTP Semantics, conditional requests
    url: https://www.rfc-editor.org/rfc/rfc9110.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Optimistinen samanaikaisuuden hallinta olettaa, että törmäykset ovat harvinaisia.
Kirjoitus hyväksytään vain, jos tieto on edelleen sama versio, jonka lukija näki.

## Selkokielellä

Kuvittele, että luet lomakkeen ja lähdet täyttämään sitä. Kun palautat sen,
vir­kailija tarkistaa, onko joku muu ehtinyt muuttaa lomaketta sillä välin. Jos on,
täyttö hylätään ja sinun pitää katsoa uusi versio.

## Teknisemmin

Toteutus perustuu versiotietoon:

```sql
UPDATE varaus
SET tila = 'vahvistettu', versio = versio + 1
WHERE id = 42 AND versio = 7;
```

Jos päivittyneitä rivejä on nolla, joku muu muutti riviä. Sovellus kertoo siitä
käyttäjälle ja pyytää lataamaan tuoreen version.

Vaihtoehto on pessimistinen lukitus, jossa rivi lukitaan heti. Optimistinen malli
sopii hyvin palveluihin, joissa luku on yleistä ja kirjoitus harvinaista. Se ei
kuitenkaan estä kaikkia ongelmia: kaksi eri riviä voi yhdessä rikkoa ehdon, joka
pitää tarkistaa tapahtuman sisällä.

Tärkeä ero: HTTP:n ehdolliset pyynnöt (`If-Match`, ETag) käyttävät samaa ideaa
verkkotasolla.

## Käytännön esimerkki

Kaksi käyttäjää avaa saman vuoron. Ensimmäinen tallentaa klo 10:00 ja versio
kasvaa 7:stä 8:aan. Toinen tallentaa klo 10:01 versiolla 7. Päivitys ei osu
mihinkään riviin, ja sovellus näyttää: "Vuoro muuttui toisaalla. Lataa uudelleen."

Ilman versiotarkistusta toinen tallennus olisi hiljaisesti korvannut ensimmäisen.

## Yleisimmät virhekäsitykset

- **"Tietokanta estää kaikki törmäykset."** Se estää vain ne, jotka se näkee.
  Sovellustason ehto voi rikkoutua kahden eri rivin kautta.
- **"Optimistinen tarkoittaa turvatonta."** Päinvastoin: se on tarkka mutta
  vaatii, että sovellus käsittelee hylkäyksen.
- **"Versioimaton päivitys on yksinkertaisempi."** Se on yksinkertaisempi kirjoittaa
  ja vaarallisempi käyttää.

## Aiheeseen liittyvät käsitteet

Optimistinen hallinta liittyy tietokantatapahtumaan, aina voimassa olevaan ehtoon
ja idempotenssiin.

## Lähteet

- PostgreSQL:n eristystasojen ohje kuvaa samanaikaisuuden mallit.
- RFC 9110 kuvaa ehdolliset pyynnöt ja ETag-vertailun.
