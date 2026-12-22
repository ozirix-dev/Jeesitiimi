---
lang: fi
id: release-plan
slug: luovutus
title: "Päätä, voiko version luovuttaa"
goal: "Tee jäljitettävä julkaisupäätös ja harjoittele palautus ilman tuotantomuutoksia."
status: published
check:
  prompt: "Mikä estää julkaisun, vaikka lähdekoodi läpäisi testit?"
  answer: 1
  options:
    - ["Paketilla on lyhyt nimi.","Nimen pituus ei osoita sisältöä."]
    - ["Paketin alkuperä on eri versio.","Testitulosta ei voi siirtää toiseen versioon."]
    - ["Katselmoija avasi tiedoston paikallisesti.","Näin paketin toimintaa voidaan kokeilla."]
---

## Harjoitus

Oleta, että tarkastettu versio on B ja paketti on rakennettu versiosta A. Kirjaa päätös ja sen peruste. Muodosta sitten paikallinen paketti tarkastetusta versiosta Gitillä. Käytä uutta tiedostonimeä, jos kohde on jo olemassa. Tarkista sisältö ja kokeile purettua tiedostoa erikseen.

Nimeä vastuuhenkilö ja viimeinen hyväksytty palautusversio. Jos sellaista ei ole todennettu, kirjaa julkaisu estetyksi. Viallinen lähtöversio ei kelpaa sellaisenaan.

```bash
git rev-parse HEAD
git archive --format=zip --output=guide.zip HEAD expedition.html
```

## Tarkista tulos

Liitä pakettiin erillinen muistio lähdetunnisteesta, hyväksymistuloksista ja palautuskokeesta. Määritä, mikä havainto keskeyttää julkaisun ja miten korjauksen onnistuminen todennetaan.

<details><summary>Vertaa malliratkaisuun</summary><p>A pysähtyy tunniste-eroon. B tarvitsee oman pakettikokeensa. Harjoittele palautus avaamalla erillinen tunnettu toimiva kopio ja toistamalla linkki- sekä neljän paikan koe.</p></details>
