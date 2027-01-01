---
id: link-target
lang: fi
title: Linkin kohde
summary: Linkin kohde on osoite tai sivun kohta, johon linkki vie. Toimiva kohde on edellytys sille, että ohje pysyy käytettävänä.
status: published
level: beginner
topics:
  - internet
synonyms:
  - link target
  - linkin kohde
  - kohdeosoite
related:
  - fragment
  - redirect
  - html
sources:
  - title: MDN – a element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a
  - title: RFC 3986 – Uniform Resource Identifier
    url: https://www.rfc-editor.org/rfc/rfc3986.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Linkin kohde on se osoite tai sivun kohta, johon linkki johtaa. Kohde voi olla
kokonainen sivu tai sivun sisäinen ankkuri.

## Selkokielellä

Linkin kohde on määränpää. Linkki itse on reittiohje; kohde on se paikka, johon
ohje johtaa.

## Teknisemmin

Kohde voi olla:

| Muoto | Esimerkki | Merkitys |
| --- | --- | --- |
| Absoluuttinen | `https://jeesitiimi.com/sanasto` | Koko osoite |
| Suhteellinen | `/sanasto` | Sama sivusto, juuresta |
| Ankkuri | `#dns` | Sama sivu, tietty kohta |
| Ulkoinen | `https://example.org` | Toinen sivusto |

Suhteellinen osoite on yleensä parempi oman sivuston sisällä: se toimii sekä
esikatselussa että tuotannossa.

Linkin tekstin pitää kertoa kohde. "Lue lisää" ei kerro, minne linkki vie.
Ruudunlukija voi listata linkit irrallaan sivusta, jolloin pelkkä "lue lisää" on
hyödytön.

Ulkoiseen kohteeseen kannattaa lisätä `rel="noreferrer noopener"`, kun linkki
avataan uuteen välilehteen.

## Käytännön esimerkki

```html
<a href="/sanasto#dns">DNS sanastossa</a>
```

Linkki vie sanastosivulle ja siirtyy DNS-kohtaan. Molemmat osat pitää tarkistaa:
sivu ja ankkuri.

## Yleisimmät virhekäsitykset

- **"Linkki toimii, jos se avautuu."** Se voi avautua väärään kohtaan.
- **"Ankkuri on erillinen asia."** Ankkuri on osa samaa kohdetta.
- **"Linkin teksti on vapaa."** Teksti on osa saavutettavuutta.

## Aiheeseen liittyvät käsitteet

Linkin kohde liittyy osoitteen tunnisteosaan, uudelleenohjaukseen ja HTML:ään.

## Lähteet

- MDN:n `a`-elementin ohje kuvaa linkin ja sen attribuutit.
- RFC 3986 määrittelee suhteelliset ja absoluuttiset osoitteet.
