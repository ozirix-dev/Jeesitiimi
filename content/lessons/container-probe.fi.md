---
lang: fi
id: container-probe
slug: terveystarkistus
title: "Mittaa myös vastauksen sisältö"
goal: "Korjaat mittauksen ja erotat käynnissä olevan prosessin valmiista palvelusta."
status: published
check:
  prompt: "Palvelu palauttaa 200 ja tekstin OK. Mitä korjattu mittaus tekee?"
  answer: 1
  options:
    - ["Hyväksyy vastauksen.","Ehto tarkistaa myös vastauksen sisällön."]
    - ["Palauttaa virheen.","Tavujen kirjainkoko poikkeaa sovitusta."]
    - ["Vaihtaa portin automaattisesti.","Mittaus ei muokkaa verkkoasetuksia."]
---

## Harjoitus

Vertaa ready.txt-tiedostoon kirjoitettua tekstiä terveystarkistuksen tavuihin. Vaihda vertailu vastaamaan palvelun palauttamaa sisältöä täsmälleen. Älä poista aikakatkaisua.

Tarkista kolme muutosta. Käynnistä vain omassa harjoitusympäristössäsi, jos kuvan lataus on sallittu. Ensimmäinen käynnistys voi hakea kuvan verkosta. Jos käynnistys epäonnistuu, tutki seuraavan jakson lokit.

```powershell
docker compose -p jtstation7 -f service.yaml up -d --wait
docker compose -p jtstation7 -f service.yaml ps -a
```

## Tarkista tulos

Odotettu tila on healthy. Kirjaa todellinen tila tai merkitse käynnistys testaamatta, jos teet pelkän tiedostotarkastuksen.

<details><summary>Vertaa malliratkaisuun</summary><p>Palvelu tuottaa kaksi pientä kirjainta. Pythonin tavujonon b"ok" vertailu palauttaa silloin poistumiskoodin 0. Pelkkä prosessin käynnistyminen ei vielä täytä ehtoa.</p></details>

[Lue lisää · docs.docker.com](https://docs.docker.com/reference/cli/docker/compose/up/)
