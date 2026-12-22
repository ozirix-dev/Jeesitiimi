---
lang: fi
id: container-log
slug: lokit
title: "Yhdistä pyyntö ja lokirivi"
goal: "Tarkistat palvelun ulkoa ja tunnistat mittauksen tuottaman lokiliikenteen."
status: published
check:
  prompt: "Lokissa näkyy vain /ready.txt. Mitä kokeilet seuraavaksi?"
  answer: 0
  options:
    - ["Haen etusivun isäntäkoneelta.","Näin mittaat myös julkaisun paikalliseen porttiin."]
    - ["Asetan käyttäjäksi root.","Puuttuva pyyntö ei osoita käyttöoikeusvirhettä."]
    - ["Poistan terveystarkistuksen.","Silloin menetät hyödyllisen vertailuhavainnon."]
---

## Harjoitus

Avaa PowerShellissä palvelun etusivu alla olevalla komennolla. Hae kontin käyttäjätiedot ja viimeiset lokirivit. Etsi oma GET-pyyntösi ja vertaa sitä toistuviin terveystarkistuksiin. Jos palvelu ei vastaa, tarkista ensin tila, sitten käynnistysloki ja vasta sen jälkeen portit.

Jos et voi käynnistää konttia, laadi koodista ennuste ja erottele se havainnoista.

```powershell
(Invoke-WebRequest -UseBasicParsing http://127.0.0.1:18080/).Content
docker compose -p jtstation7 -f service.yaml exec -T web id
docker compose -p jtstation7 -f service.yaml logs --tail 20 web
```

## Tarkista tulos

Etusivun sisältö on Station 7. Käyttäjätunnus on 65534. Erottele polut / ja /ready.txt. Kirjaa yhden pyynnön tila ja polku.

<details><summary>Vertaa malliratkaisuun</summary><p>GET / vastaa selaimen tai PowerShellin pyyntöön. Pelkät onnistuneet GET /ready.txt -rivit osoittavat sisäisen mittauksen liikenteen. Ne eivät todista ulkoista yhteyttä.</p></details>

[Lue lisää · docs.docker.com](https://docs.docker.com/reference/cli/docker/compose/logs/)
