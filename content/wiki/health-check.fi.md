---
id: health-check
lang: fi
title: Terveystarkistus
summary: Terveystarkistus on toistuva koe, joka kertoo, onko palvelu juuri nyt valmis vastaanottamaan liikennettä.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - health check
  - terveystarkastus
  - valmiustarkistus
related:
  - container
  - http
  - exit-code
sources:
  - title: Docker – Healthcheck instruction
    url: https://docs.docker.com/reference/dockerfile/#healthcheck
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Terveystarkistus on toistuva koe, joka kertoo, onko palvelu käytettävissä.
Koe palauttaa tuloksen, jota järjestelmä voi käyttää päätöksenteossa.

## Selkokielellä

Terveystarkistus on kuin ovimies, joka kokeilee kahvan toimivuutta säännöllisesti.
Pelkkä se, että talo on olemassa, ei riitä: oven pitää aueta. Jos kahva ei toimi,
ovimies ilmoittaa siitä, vaikka talo seisoisi paikallaan.

## Teknisemmin

Kontti voi olla käynnissä mutta silti toimintakyvytön. Esimerkiksi verkkopalvelu
voi käynnistyä, mutta tietokantayhteys voi puuttua. Siksi tarvitaan erillinen
tarkistus, joka testaa palvelun todellista toimintaa.

Tavallisia tapoja:

| Tapa | Mitä testaa |
| --- | --- |
| TCP-yhteys porttiin | Kuunteleeko palvelu ylipäätään |
| HTTP-pyyntö `/health` | Vastaako sovellus oikein |
| Komento kontin sisällä | Toimiiko riippuvuus, kuten tietokanta |

Dockerfile voi määritellä tarkistuksen `HEALTHCHECK`-rivillä. Orkestrointityökalu
voi käyttää tarkistusta käynnistyksen, uudelleenkäynnistyksen ja liikenteen
ohjaamisen päätöksiin.

Tärkeä ero: käynnissä oleminen ja valmiina oleminen ovat eri asioita. Käynnissä
oleva palvelu voi vielä ladata välimuistia eikä vielä vastata oikein.

## Käytännön esimerkki

```bash
docker run --rm -d --name demo -p 8080:80 \
  --health-cmd "wget -q -O /dev/null http://127.0.0.1/ || exit 1" \
  --health-interval 10s \
  --health-retries 3 \
  nginx:alpine

docker inspect --format '{{.State.Health.Status}}' demo
```

Tulos on aluksi `starting` ja muuttuu aikanaan arvoksi `healthy` tai `unhealthy`.

## Yleisimmät virhekäsitykset

- **"Jos kontti on käynnissä, palvelu toimii."** Käynnissä oleva kontti voi olla
  toimintakyvytön.
- **"Terveystarkistus korjaa ongelman."** Se havaitsee ja raportoi. Korjaaminen
  on erillinen toimenpide.
- **"Yksi tarkistus riittää kaikkiin tilanteisiin."** Tarkistuksen pitää testata
  juuri sitä asiaa, jonka pitää toimia.

## Aiheeseen liittyvät käsitteet

Terveystarkistus liittyy konttiin, HTTP:hen ja paluukoodiin.

## Lähteet

- Dockerfilen `HEALTHCHECK`-ohje määrittelee tarkistuksen syntaksin.
- Dockerin johdanto kuvaa kontin elinkaaren ja tilan.
