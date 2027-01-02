---
id: artifact
lang: fi
title: Koontituotos
summary: Koontituotos on työnkulun tuottama tiedosto tai paketti, kuten julkaisupaketti, testiraportti tai loki.
status: published
level: beginner
topics:
  - automation
synonyms:
  - artifact
  - koontituote
  - julkaisupaketti
related:
  - ci
  - cd
  - digest
sources:
  - title: GitHub – Storing workflow data as artifacts
    url: https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Koontituotos syntyy esimerkiksi koonnin tai testien aikana. Julkaisupaketin
voi toimittaa käyttöön. Testiraportti ja loki auttavat selvittämään, mitä ajossa tapahtui.

## Selkokielellä

Koontituotos on kuin leivottu leipä reseptin sijaan. Resepti on lähdekoodi, leipä
on se, mitä myydään. Jos haluat tietää, mitä myyt, sinun pitää tuntea leipä.

## Teknisemmin

Esimerkkejä:

| Konteksti | Koontituotos |
| --- | --- |
| Verkkosivu | Staattiset HTML-tiedostot ja assetit |
| Node.js | Paketoitu `dist/` tai npm-paketti |
| Kontti | Konttikuva |
| Mobiilisovellus | Allekirjoitettu asennuspaketti |

Hyvä julkaisupaketti on:

- **Toistettava.** Sama lähde ja sama ympäristö tuottavat saman tuloksen.
- **Yksilöity.** Tiiviste tai versio kertoo, mikä paketti on kyseessä.
- **Itsenäinen.** Se ei tarvitse lähdekoodia toimiakseen.

Koontituotoksen ja lähdekoodin suhde pitää pystyä todistamaan. Muuten ei tiedetä,
mitä tuotannossa todella on.

## Käytännön esimerkki

```bash
npm run build
sha256sum dist/index.html
```

Tiiviste kirjataan julkaisun yhteyteen. Myöhemmin voidaan tarkistaa, onko
tuotannossa sama tiedosto.

## Yleisimmät virhekäsitykset

- **"Koontituotos on sama kuin lähdekoodi."** Se on lähdekoodista johdettu tulos.
- **"Pelkkä versionumero riittää."** Numero voidaan antaa uudelleen eri sisällölle.
  Tiiviste ei.
- **"Tuotantoa voi korjata käsin."** Silloin tuotanto ei enää vastaa mitään
  tallennettua revisiota.

## Aiheeseen liittyvät käsitteet

Koontituotos liittyy jatkuvaan integraatioon, jatkuvaan toimitukseen ja
tiivisteeseen.

## Lähteet

- GitHubin ohje kuvaa työnkulun tuotosten tallentamisen.
- Dockerin johdanto kuvaa kuvan ja kontin suhteen.
