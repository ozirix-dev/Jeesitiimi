---
id: validation
lang: fi
title: Kelpoisuuden tarkistus
summary: Kelpoisuuden tarkistus ratkaisee, täyttääkö syöte sille asetetut ehdot, ja kertoo käyttäjälle, mikä meni väärin.
status: published
level: beginner
topics:
  - programming
synonyms:
  - validation
  - kelpoisuustarkistus
  - syötteen tarkistus
related:
  - label
  - invariant
  - boundary-value
sources:
  - title: OWASP – Input Validation Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
  - title: MDN – Constraint validation
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Kelpoisuuden tarkistus päättää, hyväksytäänkö syöte. Se tarkistaa sekä muodon
että merkityksen ja antaa käyttäjälle ymmärrettävän virheilmoituksen.

## Selkokielellä

Kelpoisuuden tarkistus on kuin ovimies, joka katsoo, että lipussa on oikea päivä
ja oikea nimi. Pelkkä lipun muoto ei riitä, jos päivä on mennyt.

## Teknisemmin

Tarkistuksen tasot:

| Taso | Esimerkki | Huomio |
| --- | --- | --- |
| Selain | `required`, `type="email"` | Helppo ohittaa |
| Sovellus | Kentän pituus ja muoto | Pakollinen |
| Tietokanta | `NOT NULL`, `CHECK` | Viimeinen varmistus |
| Liiketoiminta | Paikkoja jäljellä | Vaatii tapahtuman |

Tärkeä periaate: tarkista se, mitä aiot käyttää. Jos arvo menee SQL-kyselyyn,
se sidotaan parametriin. Jos arvo menee tiedostopolkuun, se validoidaan erikseen.
Pelkkä merkkien suodattaminen ei korvaa oikeaa käsittelyä.

Virheilmoituksen pitää kertoa, mikä meni väärin ja miten se korjataan. "Virheellinen
syöte" ei auta ketään.

## Käytännön esimerkki

```html
<label for="seats">Paikkojen määrä</label>
<input id="seats" name="seats" type="number" min="1" max="8" required
       aria-describedby="seats-help" />
<p id="seats-help">Valitse 1–8 paikkaa.</p>
```

Selain estää osan virheistä, mutta palvelin tarkistaa saman uudelleen. Selainta
ei voi pitää luotettavana rajana.

## Yleisimmät virhekäsitykset

- **"Selaimen tarkistus riittää."** Se voidaan ohittaa.
- **"Tarkistus on sama kuin puhdistus."** Tarkistus päättää hyväksynnästä,
  puhdistus muokkaa arvoa. Kumpikaan ei yksin estä kaikkia ongelmia.
- **"Virheilmoitus voi olla tekninen."** Käyttäjän pitää ymmärtää, mitä korjataan.

## Aiheeseen liittyvät käsitteet

Kelpoisuuden tarkistus liittyy nimilappuun, aina voimassa olevaan ehtoon ja
raja-arvoon.

## Lähteet

- OWASP:n ohje kuvaa syötteen tarkistuksen periaatteet.
- MDN:n ohje kuvaa selaimen rajoitteisiin perustuvan tarkistuksen.
