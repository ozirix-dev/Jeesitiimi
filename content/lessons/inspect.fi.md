---
lang: fi
id: inspect
slug: vertailu
title: "Etsi muutokseen piiloutunut virhe"
goal: "Erota käyttäjälle näkyvä teksti linkin todellisesta kohteesta rivivertailun avulla."
status: published
check:
  prompt: "Mikä on vahvin näyttö virheestä?"
  answer: 0
  options:
    - ["href osoittaa puuttuvaan tunnisteeseen","Koko esimerkissä on vain id kohde. Uudelle arvolle ei löydy vastinetta."]
    - ["Sivu ei vierinyt","Otsikko voi olla jo näkyvissä, vaikka linkki toimisi."]
    - ["Linkin teksti muuttui","Tekstin vaihto oli pyydetty muutos."]
---

## Avaa vertailu

GitHubissa muutetut tiedostot löytyvät näkymästä **Files changed**. Tässä on ehdotuksen a42c101 koko muutos tiedostossa index.html. Miinus poistaa rivin, plus lisää sen. Kolmas rivi on ennallaan.

```diff
-<a href="#kohde">Katso kohde</a>
+<a href="#reitti">Avaa reitti</a>
 <h2 id="kohde">Rantapolku</h2>
```

## Kokeile päätellä vaikutus

Vertaa linkin tekstiä ja href-arvoa erikseen. Sivulla ei ole muita tunnisteita. Mikä toimii vanhalla suoralla osoitteella? Entä kun kävijä valitsee uuden linkin?

Tee halutessasi paikallinen koe tyhjässä harjoitustiedostossa. Kopioi siihen vain lisätty rivi ilman plusmerkkiä ja muuttumaton otsikko. Avaa tiedosto ja valitse linkki. Jos otsikko on jo näkyvissä, pelkkä vieritys ei todista onnistumista.

## Tarkista tulos

Nimeä kaksi eri muutosta ja yhdistä toinen rikottuun vaatimukseen. [GitHubin katselmointiohje](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request) kuvaa rivikohtaisen palautteen.

<details><summary>Vertaa malliratkaisuun</summary><p>Teksti muuttui pyydetysti. Linkki vie nyt osoitteeseen #reitti, jolle ei ole kohdetta. Vanha #kohde toimii yhä suoraan. Korjaa linkin href ja säilytä otsikon tunniste.</p></details>
