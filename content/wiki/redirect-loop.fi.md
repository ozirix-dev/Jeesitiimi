---
id: redirect-loop
lang: fi
title: Ohjaussilmukka
summary: Ohjaussilmukka syntyy, kun uudelleenohjaus palauttaa takaisin samaan osoitteeseen eikä kohdesivulle koskaan päästä.
status: published
level: beginner
topics:
  - internet
synonyms:
  - redirect loop
  - ikuinen kierros
  - silmukka
related:
  - redirect
  - http
  - deploy
sources:
  - title: MDN – Redirections in HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections
  - title: RFC 9110 – HTTP Semantics, redirection
    url: https://www.rfc-editor.org/rfc/rfc9110.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Ohjaussilmukka on tilanne, jossa uudelleenohjaus johtaa takaisin samaan
osoitteeseen tai kierrättää samojen osoitteiden kautta. Selain lopettaa
jossain vaiheessa ja näyttää virheen.

## Selkokielellä

Ohjaussilmukka on kuin puhelinvastaaja, joka käskee soittamaan itseensä. Joka
kierroksella päädyt samaan pisteeseen.

## Teknisemmin

Tyypillisiä syitä:

| Syy | Esimerkki |
| --- | --- |
| Väärä ehto | `/*` ohjaa kaiken, myös kohdesivun |
| Protokolla | HTTP ohjaa HTTPS:ään, mutta HTTPS ohjaa takaisin HTTP:ään |
| Aliverkkotunnus | `www` ja juuri ohjaavat toisiinsa |
| Kieliversio | `/en/` ohjaa `/`:iin, joka ohjaa `/en/`:iin |
| Välimuisti | Vanha sääntö ja uusi sääntö vuorottelevat |

Selaimet lopettavat yleensä noin 20 uudelleenohjauksen jälkeen ja ilmoittavat
`ERR_TOO_MANY_REDIRECTS`. Palvelimen lokeista näkee, montako pyyntöä ehti tulla.

Silmukka voi syntyä myös vasta julkaisun jälkeen, jos ympäristökohtainen
asetus poikkeaa esikatselusta. Siksi ohjaussäännöt pitää testata tuotantoa
vastaavassa ympäristössä.

## Käytännön esimerkki

```bash
curl -sSI https://esimerkki.fi | grep -i location
curl -sSI https://esimerkki.fi/uusi | grep -i location
```

Jos ensimmäinen vastaa `/uusi` ja toinen vastaa takaisin `/`, kyseessä on silmukka.
Korjaus tehdään poistamalla toinen säännöistä tai rajaamalla ehto.

## Yleisimmät virhekäsitykset

- **"Selain on rikki."** Yleensä sääntö on väärä.
- **"Silmukka korjaantuu odottamalla."** Ei korjaannu. Sääntö pitää muuttaa.
- **"Silmukka näkyy vain selaimessa."** Se näkyy myös palvelimen lokeissa
  toistuvina pyyntöinä.

## Aiheeseen liittyvät käsitteet

Ohjaussilmukka liittyy uudelleenohjaukseen, HTTP:hen ja julkaisuun.

## Lähteet

- MDN:n uudelleenohjausohje kuvaa silmukan synnyn ja ratkaisun.
- RFC 9110 määrittelee uudelleenohjauksen semantiikan.
