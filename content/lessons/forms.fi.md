---
lang: fi
id: forms
slug: nimilappu
title: "Anna lomakekentälle nimi"
goal: "Yhdistä näkyvä ohje ja osallistujamäärän kenttä ohjelmallisesti."
status: published
check:
  prompt: "Miksi pelkkä paikkamerkki on heikko ohje?"
  answer: 1
  options:
    - ["Se kasvattaa aina kentän kokoa","Tämä ei ole ongelman varsinainen syy."]
    - ["Se katoaa kirjoitettaessa","Kentän tarkoitus ja rajat pitää voida tarkistaa myöhemminkin."]
    - ["Se estää numeroiden syöttämisen","Numerokentän tyyppi määrää syötteen käsittelyn."]
---

## Harjoitus

Kokeile selittää nykyisen numerokentän tarkoitus pelkän sivun perusteella. Lisää alla oleva label juuri ennen input-elementtiä. Tarkista, että for vastaa täsmälleen kentän id-arvoa.

Kokeile väliaikaisesti nimeä seats2 vain labelissa. Napsauta tekstiä ja vertaa toimintaan oikealla tunnisteella. Palauta yhteys.

```html
<label for="seats">Seats (1–4)</label>
```

## Tarkista tulos

Oikea teksti siirtää kohdistuksen kenttään. Sallitut rajat näkyvät myös syötön jälkeen. Kokeile arvoa 5. Rajasäännöt eivät itsessään lähetä lomaketta tai varaa paikkaa.

<details><summary>Vertaa malliratkaisuun</summary><p>Anna kentälle pysyvä nimi ja kerro rajat näkyvästi. Tarkista lisäksi, että samaa tunnistetta ei käytetä kahdessa kentässä.</p></details>
