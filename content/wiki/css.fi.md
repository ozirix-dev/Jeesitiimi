---
id: css
lang: fi
title: CSS
summary: "CSS määrittelee, miltä sivu näyttää: tekstin koon, värit, välit ja sen, miten sisältö asettuu eri näyttökokoihin."
status: published
level: beginner
topics:
  - programming
synonyms:
  - CSS
  - tyylisäännöt
  - kaskadityylit
related:
  - focus
  - html
sources:
  - title: "MDN – CSS: Cascading Style Sheets"
    url: https://developer.mozilla.org/en-US/docs/Web/CSS
  - title: W3C – CSS Snapshot
    url: https://www.w3.org/TR/CSS/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

CSS on kieli, joka määrittelee verkkosivun esityksen. Se kertoo, miten HTML:n
rakenne näytetään.

## Selkokielellä

HTML on sisältö ja rakenne. CSS on ulkoasu. Sama teksti voi näyttää erilaiselta
eri laitteilla, koska CSS voi mukautua näytön kokoon.

## Teknisemmin

CSS koostuu säännöistä:

```css
a:focus-visible {
  outline: 3px solid #995000;
  outline-offset: 4px;
}
```

Sääntö muodostuu valitsimesta ja määrityksistä. Tärkeitä käsitteitä:

| Käsite | Merkitys |
| --- | --- |
| Kaskadi | Useampi sääntö voi osua samaan elementtiin |
| Spesifisyys | Tarkempi valitsin voittaa yleisemmän |
| Periytyminen | Osa ominaisuuksista siirtyy lapsielementeille |
| Laatikkomalli | Sisältö, täyte, reunus ja marginaali |
| Media query | Säännöt tietylle näyttökoolle |

CSS ei ole ohjelmointikieli samassa mielessä kuin JavaScript, mutta nykyisin
sillä voi laskea ja reagoida tilaan.

## Käytännön esimerkki

```css
.wrap {
  width: min(1160px, 89%);
  margin-inline: auto;
}
@media (max-width: 680px) {
  .wrap {
    width: 94%;
  }
}
```

Sama sisältö toimii leveällä työpöydällä ja kapealla puhelimella ilman erillistä
sivua.

## Yleisimmät virhekäsitykset

- **"CSS on vain koristelua."** Se vaikuttaa myös luettavuuteen ja saavutettavuuteen.
  Esimerkiksi kohdistuksen näkyminen on CSS:n asia.
- **"Sama ulkoasu sopii kaikille."** Näyttökoot ja käyttötavat vaihtelevat.
- **"CSS:ää ei tarvitse testata."** Rikkoutunut asettelu voi tehdä sivusta
  käyttökelvottoman.

## Aiheeseen liittyvät käsitteet

CSS liittyy kohdistukseen ja HTML:ään.

## Lähteet

- MDN:n CSS-osio kuvaa kielen ja sen ominaisuudet.
- W3C:n CSS-kooste kokoaa voimassa olevat määrittelyt.
