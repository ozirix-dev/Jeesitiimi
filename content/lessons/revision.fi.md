---
lang: fi
id: revision
slug: korjaus
title: "Vastaa palautteeseen tekijänä"
goal: "Rajaa korjaus yhteen asiaan ja näytä katselmoijalle, mikä muuttui edellisen version jälkeen."
status: published
check:
  prompt: "Miksi katsot myös koko muutosta suhteessa lähtöversioon?"
  answer: 2
  options:
    - ["Silloin selaintestiä ei tarvita","Vertailu kertoo koodin muutoksista. Toiminta pitää silti tarkistaa."]
    - ["Silloin hyväksyntä siirtyy automaattisesti","Uusi vertailu ei anna hyväksyntää."]
    - ["Edellisen korjauksen ulkopuolelle voi jäädä virheitä","Pieni korjaus näyttää vain osan koko ehdotuksesta."]
---

## Vaihda roolia

Olet nyt tekijä. Palautteen mukaan otsikon tunnisteen pitää säilyä. Korjaa linkki omassa luonnoksessasi. Vertaa tulostasi seuraavaan muutokseen versiosta a42c101 versioon **b42c102**.

```diff
-<a href="#reitti">Avaa reitti</a>
+<a href="#kohde">Avaa reitti</a>
 <h2 id="kohde">Rantapolku</h2>
```

## Tarkista kahdesta suunnasta

1. Vertaa uutta versiota edelliseen ehdotukseen. Mikä virhe korjaantui?
2. Vertaa koko ehdotusta alkuperäiseen lähtöversioon, jonka teksti oli Katso kohde ja kohde #kohde. Jäikö mukaan muuta kuin uusi teksti?
3. Kirjoita vastaus katselmoijalle. Viittaa uuteen tunnisteeseen ja erota jo tehty tarkistus vielä tarvittavasta kokeesta.

## Tarkista tulos

Vastauksesta pitää selvitä, mikä väite perustuu koodin lukemiseen. Älä väitä tehneesi selaintestiä, jos et ole ajanut sitä.

<details><summary>Vertaa malliratkaisuun</summary><p>Korjasin versiossa b42c102 href-arvon vastaamaan alkuperäistä kohde-tunnistetta. Rivivertailun mukaan vain teksti vaihtuu alkuperäisestä. Varmistan vielä selaimessa molemmat kulkureitit ja pyydän uuden tarkistuksen.</p></details>
