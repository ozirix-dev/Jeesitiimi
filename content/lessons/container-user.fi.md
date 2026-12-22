---
lang: fi
id: container-user
slug: kayttaja
title: "Vaihda Linux-käyttäjä"
goal: "Valitset prosessille rajatut oikeudet ja tunnistat sen tarvitseman kirjoitustilan."
status: published
check:
  prompt: "Mihin sovellus tallentaa etusivun?"
  answer: 0
  options:
    - ["Polkuun /tmp/site/index.html.","Prosessi vaihtaa ensin työhakemistoon /tmp/site."]
    - ["Isäntäkoneen projektikansioon.","Kansiota ei ole liitetty konttiin."]
    - ["Suoraan kuvan juureen.","Koodi kirjoittaa suhteelliseen polkuun hakemiston vaihdon jälkeen."]
---

## Harjoitus

Etsi ensimmäinen TODO. Vaihda käyttäjäksi ja ryhmäksi numero 65534 muodossa `"65534:65534"`. Säilytä vain lukuun avattu juuritiedostojärjestelmä ja kirjoitettava tmpfs. Seuraa Python-koodia hakemiston luonnista kahteen tiedostokirjoitukseen. Mikä riippuvuus rikkoutuisi, jos poistaisit tmpfs-määrityksen?

Tarkista muutos JSON-tulosteesta ennen käynnistystä.

```powershell
docker compose -p jtstation7 -f service.yaml config --format json
```

## Tarkista tulos

Kentät user ja read_only osoittavat eri asioita. Nimeä molemmat sekä sijainti, jossa prosessi saa luoda tiedostoja.

<details><summary>Vertaa malliratkaisuun</summary><p>Käyttäjätunnus ei ole 0. Juuritiedostojärjestelmä on vain luettavissa. Tilapäinen /tmp sallii sivujen luonnin, mutta siihen ei voi jättää pysyvää tietoa.</p></details>

[Lue lisää · docs.docker.com](https://docs.docker.com/reference/compose-file/services/)
