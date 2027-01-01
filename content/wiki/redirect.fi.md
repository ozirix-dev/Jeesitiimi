---
id: redirect
lang: fi
title: Uudelleenohjaus
summary: Uudelleenohjaus kertoo selaimelle, että pyydetty osoite on muuttunut ja sisältö löytyy toisesta osoitteesta.
status: published
level: beginner
topics:
  - internet
synonyms:
  - redirect
  - uudelleenohjaus
  - "301"
related:
  - redirect-loop
  - http
  - deploy
sources:
  - title: RFC 9110 – HTTP Semantics, redirection
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - title: MDN – Redirections in HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Uudelleenohjaus on palvelimen vastaus, joka kertoo selaimelle, että pyydetty
sisältö löytyy toisesta osoitteesta. Selain tekee uuden pyynnön siihen.

## Selkokielellä

Uudelleenohjaus on kuin muuttoilmoitus. Vanhaan osoitteeseen tullut kirje
ohjataan uuteen osoitteeseen, eikä lähettäjän tarvitse tietää muutoksesta.

## Teknisemmin

Yleisimmät tilakoodit:

| Koodi | Merkitys | Välimuisti |
| --- | --- | --- |
| 301 | Pysyvä siirto | Selain saa muistaa |
| 302 | Väliaikainen siirto | Ei saa muistaa pysyvästi |
| 307 | Väliaikainen, metodi säilyy | Ei saa muistaa pysyvästi |
| 308 | Pysyvä, metodi säilyy | Selain saa muistaa |

Ero 301:n ja 307:n välillä on metodissa. Vanhemmat selaimet saattoivat muuttaa
`POST`-pyynnön `GET`-pyynnöksi 301:n ja 302:n kohdalla. 307 ja 308 säilyttävät
metodin.

Uudelleenohjausketju kannattaa pitää lyhyenä. Jokainen askel on uusi pyyntö, ja
pitkä ketju hidastaa sivua ja vaikeuttaa vianetsintää.

## Käytännön esimerkki

```bash
curl -I https://esimerkki.fi/vanha-sivu
# HTTP/2 301
# location: https://esimerkki.fi/uusi-sivu
```

Cloudflare Pagesissa ohjaukset määritellään `_redirects`-tiedostossa. Sääntö
kannattaa testata ennen julkaisua, koska väärä sääntö voi ohjata koko sivuston
silmukkaan.

## Yleisimmät virhekäsitykset

- **"301 ja 302 ovat sama asia."** Pysyvyys ja välimuisti eroavat.
- **"Uudelleenohjaus korjaa vanhat linkit pysyvästi."** Vain jos kohde säilyy.
  Muuten syntyy uusi katkennut linkki.
- **"Ketju on harmiton."** Jokainen askel lisää viivettä ja virhemahdollisuutta.

## Aiheeseen liittyvät käsitteet

Uudelleenohjaus liittyy ohjaussilmukkaan, HTTP:hen ja julkaisuun.

## Lähteet

- RFC 9110 määrittelee uudelleenohjauksen semantiikan.
- MDN:n ohje kuvaa uudelleenohjauksen tyypit ja käytön.
