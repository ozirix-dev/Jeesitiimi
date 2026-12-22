---
lang: fi
id: html
slug: ensimmainen-sivu
title: "Avaa oma sivu selaimessa"
goal: "Kirjoita ensimmäinen HTML-tiedosto ja kokeile sivun sisäistä linkkiä."
status: published
check: {"prompt":"Sivun otsikko muuttui, mutta välilehdellä lukee yhä Retkivihko. Mitä muutit?","answer":0,"options":[["h1-elementtiä","h1 näkyy sivulla. Välilehden nimi tulee title-elementistä."],["title-elementtiä","Tämä vaihtaisi välilehden nimen. Katso body-osan pääotsikkoa."],["Linkin href-arvoa","href määrää linkin kohteen. Se ei vaihda otsikkoa."]]}
---

## Luo sivu

Valitse VS Coden tiedostopuussa **New File**. Luo oma-sivu-kansioon **index.html**. Jos tiedosto on jo olemassa, älä korvaa sitä, vaan tarkista harjoituskansio.

```html
<!doctype html>
<html lang="fi">
<head>
  <meta charset="utf-8">
  <title>Retkivihko</title>
</head>
<body>
  <h1>Retkivihko</h1>
  <a href="#kohde">Katso kohde</a>
  <h2 id="kohde">Lähimetsä</h2>
  <p>Polku alkaa sillalta.</p>
</body>
</html>
```

Tallenna ja avaa tiedosto Resurssienhallinnasta selaimeen. Osoite alkaa paikallisesta tiedostosta. Sivua ei ole julkaistu verkossa.

## Kokeile itse

Vaihda pääotsikkoa h1-elementissä ja pidä title ennallaan. Tallenna, päivitä selain ja napsauta linkkiä.

## Tarkista tulos

Sivun otsikko vaihtui, välilehden nimi säilyi ja osoitteen loppuun ilmestyi #kohde.

<details><summary>Tarvitsetko vihjeen?</summary><p>Välilehden otsikko on head-osassa. Sivun otsikko on body-osassa.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Tarkista, että tiedoston nimi on index.html ilman .txt-loppua. Linkin href-arvon risuaidan jälkeisen sanan pitää vastata kohteen id-arvoa.</p></details>
