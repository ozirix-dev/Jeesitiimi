---
id: focus
lang: fi
title: Kohdistus
summary: Kohdistus kertoo, mihin elementtiin seuraava näppäintoiminto vaikuttaa. Näkyvä kohdistus on välttämätön näppäimistökäytölle.
status: published
level: beginner
topics:
  - programming
synonyms:
  - focus
  - kohdistus
  - fokus
related:
  - status-message
  - css
  - label
sources:
  - title: W3C – Understanding SC 2.4.7 Focus Visible
    url: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
  - title: MDN – :focus-visible
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Kohdistus on se kohta sivulla, johon näppäimistön ja avustavan teknologian
toiminnot kohdistuvat juuri nyt.

## Selkokielellä

Kohdistus on kuin kohdevalo. Ilman valoa et tiedä, mitä nappia painat seuraavaksi.
Näkevä hiirikäyttäjä voi ohittaa asian, mutta näppäimistökäyttäjä ei voi.

## Teknisemmin

Kohdistus siirtyy:

| Toiminto | Vaikutus |
| --- | --- |
| `Tab` | Seuraava kohdistettava elementti |
| `Shift+Tab` | Edellinen |
| Napsautus | Kohdistus siirtyy elementtiin, jos se on kohdistettava |
| Ohjelmallinen siirto | `element.focus()` |

Kohdistusjärjestyksen pitää noudattaa visuaalista järjestystä. Jos CSS siirtää
elementtejä eri järjestykseen kuin HTML, näppäimistökäyttäjä etenee loogisesti
väärin.

Kohdistuksen näkyminen hoidetaan CSS:llä. `:focus-visible` rajaa korostuksen
tilanteisiin, joissa käyttäjä todennäköisesti käyttää näppäimistöä. Korostusta ei
saa poistaa kokonaan.

Kun sisältö muuttuu ilman sivun latausta, kohdistus pitää käsitellä tietoisesti:
joko siirtää se oikeaan paikkaan tai jättää se paikoilleen ja ilmoittaa muutoksesta
tilaviestillä.

## Käytännön esimerkki

```css
:focus-visible {
  outline: 3px solid #995000;
  outline-offset: 4px;
}
```

Kokeile sivua pelkällä näppäimistöllä: paina `Tab` ja katso, näkyykö kohde aina.

## Yleisimmät virhekäsitykset

- **"Kohdistus on sama kuin valittu."** Valinta on eri tila. Kohdistus kertoo,
  mihin toiminto kohdistuu.
- **"Korostuksen voi poistaa, koska se on ruma."** Se tekee sivusta
  käyttökelvottoman näppäimistökäyttäjälle.
- **"Hiirikäyttäjää ei tarvitse huomioida."** Korostus auttaa myös silloin, kun
  kohdistus siirtyy ohjelmallisesti.

## Aiheeseen liittyvät käsitteet

Kohdistus liittyy tilaviestiin, CSS:ään ja nimilappuun.

## Lähteet

- W3C:n WCAG-ohje kuvaa näkyvän kohdistuksen vaatimuksen.
- MDN:n `:focus-visible`-sivu kuvaa valitsimen käytön.
