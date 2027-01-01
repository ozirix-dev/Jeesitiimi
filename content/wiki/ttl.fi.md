---
id: ttl
lang: fi
title: TTL
summary: TTL eli voimassaoloaika kertoo sekunteina, kuinka kauan välimuisti saa käyttää samaa DNS-vastausta.
status: published
level: beginner
topics:
  - internet
synonyms:
  - voimassaoloaika
  - time to live
  - elinaika
related:
  - dns
  - cname
sources:
  - title: RFC 1034 – Domain names, concepts and facilities
    url: https://www.rfc-editor.org/rfc/rfc1034.html
  - title: Cloudflare – DNS TTL
    url: https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

TTL on DNS-vastauksen voimassaoloaika sekunteina. Se kertoo, kuinka kauan
kysyjä saa käyttää samaa vastausta ennen kuin sen pitää kysyä uudelleen.

## Selkokielellä

TTL on kuin maitopurkissa oleva päiväys. Niin kauan kuin päiväys on voimassa,
kaupan ei tarvitse kysyä tuottajalta, onko tuote tuore. Lyhyt TTL tarkoittaa
tuoreempaa tietoa ja enemmän kyselyitä. Pitkä TTL tarkoittaa vähemmän liikennettä
ja hitaampaa muutosten leviämistä.

## Teknisemmin

Kun nimipalvelin vastaa, se liittää mukaan TTL-arvon. Ratkaisija tallentaa
vastauksen välimuistiin ja vähentää jäljellä olevaa aikaa. Kun aika loppuu,
seuraava kysely menee uudelleen auktoriteettiselle nimipalvelimelle.

Tyypillisiä arvoja:

| Arvo | Merkitys |
| --- | --- |
| 300 s | Viisi minuuttia. Sopii muutoksen testaamiseen. |
| 3600 s | Tunti. Tavallinen oletusarvo monissa palveluissa. |
| 86400 s | Vuorokausi. Vähentää kyselyitä, hidastaa muutoksia. |

Ennen suunniteltua siirtoa TTL lasketaan usein väliaikaisesti alas. Silloin
vanha vastaus vanhenee nopeasti, ja siirron jälkeen arvo voidaan palauttaa.

## Käytännön esimerkki

Jos verkkokaupan osoite siirretään uudelle palvelimelle ja TTL on 86400, osa
käyttäjistä näkee vanhan palvelimen vielä vuorokauden ajan. Jos TTL on 300,
siirtymä on ohi noin viidessä minuutissa. Tämä kannattaa suunnitella etukäteen,
ei kesken siirron.

## Yleisimmät virhekäsitykset

- **"TTL on vasteaika."** TTL ei mittaa nopeutta vaan välimuistin voimassaoloa.
- **"Nollan TTL takaa välittömän muutoksen."** Jotkut välittäjät noudattavat
  minimiarvoja, ja selaimen oma välimuisti voi silti viivyttää muutosta.
- **"TTL kannattaa aina pitää pienenä."** Jokainen vanheneminen tuottaa uuden
  kyselyn. Turhaan pieni arvo lisää kuormaa.

## Aiheeseen liittyvät käsitteet

TTL liittyy suoraan DNS:ään ja CNAME-tietueeseen. CNAME-ketjussa jokaisella
tasolla on oma TTL, ja hitain niistä määrää kokonaisviiveen.

## Lähteet

- RFC 1034 kuvaa välimuistin ja voimassaoloajan periaatteen.
- Cloudflaren DNS-ohje selittää TTL-arvot ja niiden käytön hallintapaneelissa.
