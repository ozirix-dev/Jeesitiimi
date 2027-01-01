---
id: label
lang: fi
title: Nimilappu
summary: Nimilappu antaa lomakekentälle nimen, jonka käyttäjä ja avustava teknologia voivat ymmärtää.
status: published
level: beginner
topics:
  - programming
synonyms:
  - label
  - nimilappu
  - kentän nimi
related:
  - focus
  - validation
  - status-message
sources:
  - title: MDN – label element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label
  - title: W3C – Understanding SC 1.3.1 Info and Relationships
    url: https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Nimilappu yhdistää lomakekentän ja sitä kuvaavan tekstin. Se kertoo, mitä
kenttään pitää kirjoittaa.

## Selkokielellä

Nimilappu on kuin lomakkeen rivi "Nimi:". Ilman sitä käyttäjä näkee laatikon mutta
ei tiedä, mitä siihen kuuluu.

## Teknisemmin

Kaksi tapaa yhdistää:

```html
<label for="email">Sähköposti</label>
<input id="email" name="email" type="email" />
```

```html
<label>
  Sähköposti
  <input name="email" type="email" />
</label>
```

Ensimmäinen tapa on yleisempi, koska se pitää tekstin ja kentän erillään
asettelua varten.

Nimilapun pitää olla näkyvä. Pelkkä `aria-label` tai paikkamerkki (`placeholder`)
ei riitä: paikkamerkki katoaa kirjoitettaessa, eikä sitä voi tarkistaa
jälkikäteen.

Nimilapun pitää kuvata tarkoitusta, ei muotoa. "Sähköposti" on parempi kuin
"Tekstikenttä 2".

## Käytännön esimerkki

```html
<label for="query">Etsi käsitettä</label>
<input id="query" type="search" name="q" />
```

Napsautus nimilappuun siirtää kohdistuksen kenttään. Tämä auttaa erityisesti
pienellä näytöllä.

## Yleisimmät virhekäsitykset

- **"Paikkamerkki riittää nimilapuksi."** Ei riitä. Se katoaa ja sen kontrasti on
  usein heikko.
- **"Nimilappu on vain visuaalinen."** Se on myös ohjelmallinen yhteys kentän ja
  tekstin välillä.
- **"Nimilappu voi olla kentän sisällä."** Voi, mutta silloin asettelu ja
  monimutkaisemmat kentät vaikeutuvat.

## Aiheeseen liittyvät käsitteet

Nimilappu liittyy kohdistukseen, kelpoisuuden tarkistukseen ja tilaviestiin.

## Lähteet

- MDN:n `label`-sivu kuvaa elementin ja sen käytön.
- WCAG:n ohje kuvaa tiedon ja rakenteen suhteen vaatimuksen.
