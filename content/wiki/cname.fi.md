---
id: cname
lang: fi
title: CNAME
summary: CNAME on DNS-tietue, joka ilmoittaa, että nimi on toinen nimi toiselle nimelle.
status: published
level: beginner
topics:
  - internet
synonyms:
  - alias-tietue
  - kanoninen nimi
  - alias
related:
  - dns
  - ttl
sources:
  - title: RFC 1034 – Domain names, concepts and facilities
    url: https://www.rfc-editor.org/rfc/rfc1034.html
  - title: Cloudflare – DNS record types
    url: https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

CNAME eli Canonical Name on DNS-tietue, joka kertoo, että yksi nimi on alias
toiselle nimelle. Kyselijä saa vastaukseksi kohdenimen ja jatkaa kyselyä siihen.

## Selkokielellä

CNAME on kuin postin osoitteenohjaus. Kirje, joka on osoitettu vanhaan
osoitteeseen, ohjataan eteenpäin uuteen. Vastaanottaja on sama, mutta nimi
on eri.

## Teknisemmin

Kun kysytään `www.esimerkki.fi` ja tietue on CNAME, vastaus ei sisällä
IP-osoitetta vaan kohdenimen, esimerkiksi `esimerkki.fi`. Ratkaisija tekee
uuden kyselyn kohdenimelle ja palauttaa lopullisen osoitteen.

CNAME:n rajoitukset ovat tärkeitä:

- Samalla nimellä ei voi olla CNAME-tietuetta ja muuta tietuetta. Poikkeuksena
  DNSSEC-tietueet.
- Juurinimeen (`esimerkki.fi`) ei yleensä voi asettaa CNAME:a, koska juurella
  on pakollisia tietueita kuten NS ja SOA. Tähän käytetään yleensä ALIAS-,
  ANAME- tai vastaavaa palveluntarjoajan mekanismia.
- Jokaisella ketjun tasolla on oma TTL, joten ketju voi hidastaa vastausta.

## Käytännön esimerkki

Tyypillinen asetus:

| Nimi | Tyyppi | Arvo |
| --- | --- | --- |
| `www` | CNAME | `jeesitiimi.com` |
| `jeesitiimi.com` | A | `203.0.113.10` |

Näin `www` seuraa automaattisesti juuren osoitetta. Jos juuren osoite vaihtuu,
vain yhtä tietuetta tarvitsee muuttaa.

## Yleisimmät virhekäsitykset

- **"CNAME ja A-tietue ovat vaihtoehtoja samalle riville."** Ne ovat eri
  tietuetyyppejä, joilla on eri merkitys. CNAME viittaa nimeen, A osoitteeseen.
- **"CNAME toimii missä tahansa."** Juurinimellä se rikkoo yleensä muut
  tietueet.
- **"CNAME nopeuttaa."** Päinvastoin: jokainen taso vaatii oman kyselyn.

## Aiheeseen liittyvät käsitteet

CNAME rakentuu DNS:n päälle ja jakaa TTL-käyttäytymisen sen kanssa.

## Lähteet

- RFC 1034 määrittelee CNAME-tietueen ja aliaksen käsitteen.
- Cloudflaren tietuetyyppien ohje näyttää, miten CNAME asetetaan käytännössä.
