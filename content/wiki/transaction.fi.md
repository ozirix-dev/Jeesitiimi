---
id: transaction
lang: fi
title: Tietokantatapahtuma
summary: Tietokantatapahtuma on työkokonaisuus, joka vahvistetaan tai perutaan yhtenä. Osittaista tulosta ei jää.
status: published
level: intermediate
topics:
  - databases
synonyms:
  - transaction
  - tapahtuma
  - transaktio
related:
  - invariant
  - idempotence
  - optimistic-concurrency
sources:
  - title: PostgreSQL – Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
  - title: SQLite – Transaction
    url: https://www.sqlite.org/lang_transaction.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tietokantatapahtuma kokoaa useita muutoksia yhdeksi kokonaisuudeksi. Joko kaikki
muutokset vahvistetaan tai mikään niistä ei jää voimaan.

## Selkokielellä

Tapahtuma on kuin tilisiirto kahden tilin välillä. Rahaa ei saa lähteä yhdeltä
tililtä ilman, että se saapuu toiselle. Jos jokin vaihe epäonnistuu, koko siirto
perutaan.

## Teknisemmin

Esimerkissä `db` on Pythonin `sqlite3.connect()`-yhteys oletusasetuksilla.
Tilien tunnisteet ovat yksilöllisiä. Tarkista molempien päivitysten rivimäärä.

```python
with db:
    if db.execute("UPDATE tili SET saldo = saldo - 20 WHERE id = 1 AND saldo >= 20").rowcount != 1:
        raise ValueError("Lähtötili puuttuu tai saldo ei riitä")
    if db.execute("UPDATE tili SET saldo = saldo + 20 WHERE id = 2").rowcount != 1:
        raise ValueError("Vastaanottaja puuttuu")
```

Puuttuva vastaanottaja ei aiheuta SQL-virhettä. Toinen päivitys muuttaa silloin
nolla riviä. Poikkeus poistuu `with`-lohkosta ja yhteys peruu myös veloituksen.
Yhteys vahvistaa siirron vasta, kun molemmat päivitykset onnistuvat.

Tapahtuman ominaisuudet kuvataan usein lyhenteellä ACID:

| Kirjain | Merkitys |
| --- | --- |
| A | Atomisuus: kaikki tai ei mitään |
| C | Johdonmukaisuus: ehdot säilyvät |
| I | Eristäminen: samanaikaiset tapahtumat eivät sekoitu |
| D | Kestävyys: vahvistettu tieto säilyy |

Eristystaso vaikuttaa siihen, mitä samanaikainen lukija näkee. Korkeampi taso on
turvallisempi mutta voi lukita enemmän.

Tapahtuma ei korvaa sovellustason tarkistuksia. Jos liiketoimintasääntö puuttuu,
tapahtuma vahvistaa vääränkin tuloksen yhtenäisesti.

## Käytännön esimerkki

```python
with db:
    if db.execute("UPDATE varaus SET paikkoja = paikkoja - 1 WHERE id = 7 AND paikkoja > 0").rowcount != 1:
        raise ValueError("Varaus ei onnistunut")
```

Nolla riviä tarkoittaa, että varausta 7 ei löytynyt tai vapaita paikkoja ei
ollut. Kerro käyttäjälle onnistumisesta vasta vahvistuksen jälkeen.

## Yleisimmät virhekäsitykset

- **"Tapahtuma estää kaikki kilpajuoksut."** Vain ne, jotka osuvat samoihin
  riveihin ja jotka on tarkistettu tapahtuman sisällä.
- **"Pitkä tapahtuma on tehokas."** Se lukitsee resursseja ja hidastaa muita.
- **"Rollback palauttaa myös ulkoiset palvelut."** Ei palauta. Sähköpostin lähetys
  tai maksun veloitus on eri asia.

## Aiheeseen liittyvät käsitteet

Tapahtuma liittyy aina voimassa olevaan ehtoon, idempotenssiin ja optimistiseen
samanaikaisuuden hallintaan.

## Lähteet

- PostgreSQL:n tapahtumaohje kuvaa `BEGIN`, `COMMIT` ja `ROLLBACK`.
- SQLiten tapahtumaohje kuvaa tapahtuman ja lukitustilat.
