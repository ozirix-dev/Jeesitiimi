---
lang: fi
id: rollback
slug: palautusharjoitus
title: "Harjoittele palautus ja uusintajulkaisu"
goal: "Päätä milloin eteneminen pysäytetään ja kuinka toiminta osoitetaan palautuksen jälkeen."
status: published
check:
  prompt: "Milloin häiriön voi todeta korjatuksi?"
  answer: 0
  options:
    - ["Kun oikea versio ja kriittiset polut on varmennettu","Havainto kohdistuu alkuperäiseen vikaan."]
    - ["Heti kun palautus käynnistyy","Tulos ei ole vielä tiedossa."]
    - ["Kun etusivu avautuu","Se toimi myös häiriön aikana."]
---

## Itsenäinen näyttö

Simulaatiossa r19 on julkaistu luvalla. Etusivu toimii, mutta viimeisen paikan varaus epäonnistuu kolmessa toistossa. r18 on aiemmin testattu tuotantoversio. Tietomallia ei muutettu.

Kirjaa päätös, palautuskohteen kelpoisuus, vastuuhenkilö ja tarkistukset. Muuta sitten oletusta niin, ettei r18 ymmärräkään uutta tietomallia.

## Tarkista tulos

Erota toiminnan palautus lähdekoodin korjaamisesta. Vaadi näyttö tavallisesta varauksesta, viimeisestä paikasta ja täydestä retkestä. Julkaisua ei tehdä tässä harjoituksessa.

<details><summary>Vertaa malliratkaisuun</summary><p>Pysäytä eteneminen, varmista saatavilla oleva yhteensopiva palautusversio ja hanki erillinen lupa. Jos tietomalli on muuttunut yhteensopimattomaksi, selvitä korjaava versio ennen palautusta.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/rollbacks/)
