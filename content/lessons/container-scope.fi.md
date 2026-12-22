---
lang: fi
id: container-scope
slug: rajaa-laboratorio
title: "Rajaa oma konttiharjoitus"
goal: "Tunnistat, mitä Compose aikoo käynnistää ennen kuin annat sille luvan."
status: published
check:
  prompt: "Mitä onnistunut config-tarkistus osoittaa?"
  answer: 1
  options:
    - ["Sivustoon saa jo yhteyden.","Tämä komento ei käynnistä palvelua."]
    - ["Compose osaa tulkita tiedoston.","Voit tarkastella yhdistettyjä asetuksia ennen käynnistystä."]
    - ["Portti on varmasti vapaa.","Toinen ohjelma voi jo kuunnella samaa porttia."]
---

## Harjoitus

Lataa aloitustiedosto tyhjään kansioon ja lue se. Käytä erillistä paikallista Linux-konttiympäristöä. Käytä kaikissa komennoissa samaa työkansiota ja tiedostonimeä service.yaml. Alla oleva ensimmäinen komento näyttää aktiivisen Docker-yhteyden. Varmista sen kohde omista asetuksistasi. Jos kohde on etäkone tai tuntematon, keskeytä. Tarkista myös, että projektinimi `jtstation7` on vapaa eikä TCP-portti 18080 ole käytössä.

Selvitä asetuksista, mikä kuva haetaan ja mihin tiedostot kirjoitetaan. Pelkkään määrityksen tarkasteluun riittää viimeinen komento.

```powershell
docker context show
docker compose ls -a
Get-NetTCPConnection -State Listen | Where-Object LocalPort -eq 18080
docker compose -p jtstation7 -f service.yaml config
```

## Tarkista tulos

Etsi tulosteesta palvelu web, portin osoite ja kirjoitettava hakemisto. Älä käynnistä aloitusversiota. Se käyttää pääkäyttäjää.

<details><summary>Vertaa malliratkaisuun</summary><p>Kuva on python:3.13-alpine. Sivusto syntyy väliaikaisesti /tmp/site-hakemistoon. Portti on sidottu osoitteeseen 127.0.0.1. Config ei todista palvelun toimivuutta.</p></details>

[Lue lisää · docs.docker.com](https://docs.docker.com/reference/cli/docker/compose/config/)
