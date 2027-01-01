---
id: fragment
lang: fi
title: Osoitteen tunnisteosa
summary: Osoitteen tunnisteosa on risuaitaa seuraava osa, jota selain ei lähetä palvelimelle. Sitä käytetään sivun sisäiseen kohtaan.
status: published
level: beginner
topics:
  - internet
synonyms:
  - fragment
  - ankkuri
  - hash
related:
  - link-target
  - redirect
sources:
  - title: RFC 3986 – Uniform Resource Identifier, fragment
    url: https://www.rfc-editor.org/rfc/rfc3986.html
  - title: MDN – URL fragment
    url: https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Osoitteen tunnisteosa on `#`-merkin jälkeen tuleva osa osoitetta. Selain käyttää
sitä sivun sisäiseen kohtaan siirtymiseen.

## Selkokielellä

Tunnisteosa on kuin kirjan sivunumero ja kappaleen merkintä samassa. Kirja on
sama, mutta lukija siirtyy suoraan oikeaan kohtaan.

## Teknisemmin

Osoitteessa `https://jeesitiimi.com/sanasto#dns`:

| Osa | Arvo |
| --- | --- |
| Skeema | `https` |
| Isäntä | `jeesitiimi.com` |
| Polku | `/sanasto` |
| Tunnisteosa | `dns` |

Tärkeä ominaisuus: selain ei lähetä tunnisteosaa palvelimelle. Palvelin näkee
vain pyynnön polulle `/sanasto`. Siksi tunnisteosalla ei voi ohjata palvelimen
toimintaa, ja se ei näy palvelimen lokeissa.

Jos sivulla on elementti, jonka `id` on `dns`, selain siirtyy siihen. Jos
elementtiä ei ole, selain ei tee mitään.

Nykyään yksisivuiset sovellukset käyttävät tunnisteosaa myös näkymän tilaan.
Silloin tieto ei kulje palvelimelle, mutta se näkyy selaushistoriassa.

## Käytännön esimerkki

```html
<h2 id="dns">DNS</h2>
<a href="#dns">Siirry DNS-kohtaan</a>
```

Linkki `#dns` toimii ilman JavaScriptiä. Se on tärkeää saavutettavuudelle ja
siksi, että syvät linkit säilyvät.

## Yleisimmät virhekäsitykset

- **"Palvelin näkee tunnisteosan."** Ei näe. Se on selaimen käsiteltävä.
- **"Tunnisteosa on hakuparametri."** Hakuparametrit tulevat `?`-merkin jälkeen
  ja ne lähetetään palvelimelle.
- **"Väärä tunnisteosa aiheuttaa virheen."** Yleensä ei. Selain vain jättää
  siirtymättä.

## Aiheeseen liittyvät käsitteet

Tunnisteosa liittyy linkin kohteeseen ja uudelleenohjaukseen.

## Lähteet

- RFC 3986 määrittelee tunnisteosan osana URI-rakennetta.
- MDN:n sivu kuvaa tunnisteosan käytön selaimessa.
