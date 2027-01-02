---
id: health-check
lang: fi
title: Terveystarkistus
summary: Terveystarkistus mittaa palvelun toimintaa. Tarkistuksen tarkoitus ratkaisee, mitä tuloksesta voi päätellä.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - health check
  - terveystarkastus
  - palvelun tilan tarkistus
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

Kubernetes erottaa kolme tarkistusta.

- **Käynnistys (startup)** kertoo, onko sovellus käynnistynyt.
- **Toimintakyky (liveness)** kertoo, toimiiko sovellus yhä vai pitääkö se käynnistää uudelleen.
- **Valmius (readiness)** kertoo, voiko palvelulle ohjata liikennettä. Sovellus voi vielä ladata välimuistia.

## Käytännön esimerkki

```bash
docker run --rm -d --name demo \
  --health-cmd "wget -q -O /dev/null http://127.0.0.1/ || exit 1" \
  --health-interval 10s \
  --health-retries 3 \
  nginx:alpine

docker inspect --format '{{.State.Health.Status}}' demo
```

Tarkistus toimii kontin sisällä. Jos tulos on `starting`, odota hetki ja toista
`docker inspect`. Tulos muuttuu arvoksi `healthy` tai `unhealthy`. Kun olet valmis,
pysäytä kontti. Valitsin `--rm` poistaa sen samalla.

```bash
docker stop demo
```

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
