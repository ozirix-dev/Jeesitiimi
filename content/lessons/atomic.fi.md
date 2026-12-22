---
lang: fi
id: atomic
slug: viimeinen-paikka
title: "Varaa viimeinen paikka yhdellä päivityksellä"
goal: "Selitä, miten ehto ja muutos liittyvät samaan kirjoitukseen."
status: published
check:
  prompt: "Mikä sitoo paikkatarkistuksen vähennykseen?"
  answer: 0
  options:
    - ["UPDATE-lauseen free > 0 -ehto","Tietokanta arvioi ehdon samassa kirjoituksessa."]
    - ["Ensimmäinen tulostus","Tulostus tapahtuu vasta päivityksen jälkeen."]
    - ["Paluuarvo 201","Se kuvaa onnistumista eikä säätele kirjoitusta."]
---

## Harjoitus

Piirrä aikajana kahdesta peräkkäisestä R1-kutsusta. Kirjaa free ennen kirjoitusta, muuttuneiden rivien määrä ja free kirjoituksen jälkeen. Lisää väliaikainen print(changed) heti rowcount-rivin jälkeen samalle sisennystasolle kuin changed-muuttuja.

Vertaa lähestymistapaan, jossa kaksi lukijaa voisi ensin nähdä yhden paikan ja kumpikin päättää myöntää sen. Mikä osa päätöksestä on siirretty tietokantaan?

## Tarkista tulos

Erottele tilanteet, joissa nolla riviä muuttuu. Nimeä myös yksi asia, jota peräkkäiset kutsut eivät testaa.

<details><summary>Vertaa malliratkaisuun</summary><p>R1 muuttuu kerran arvosta 1 arvoon 0. Toinen päivitys ei täytä ehtoa. SELECT erottaa täyden retken puuttuvasta. Koe ei mittaa rinnakkaisten yhteyksien lukitusvirheitä.</p></details>

[Lue lisää · www.sqlite.org](https://www.sqlite.org/lang_transaction.html)
