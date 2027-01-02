---
id: port-mapping
lang: fi
title: Porttiohjaus
summary: Porttiohjaus yhdistää isäntäkoneen portin kontin sisäiseen porttiin, jotta palveluun pääsee kontin ulkopuolelta.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - port mapping
  - port forwarding
  - portin julkaisu
related:
  - container
  - http
  - health-check
sources:
  - title: Docker – Port publishing and mapping
    url: https://docs.docker.com/engine/network/packet-filtering-firewalls/
  - title: Docker – Networking overview
    url: https://docs.docker.com/engine/network/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Porttiohjaus kertoo, että isäntäkoneen tiettyyn porttiin saapuva liikenne
välitetään kontin tiettyyn porttiin. Dockerin oletusverkossa julkaisu voi avata palvelun myös
muulle verkolle. Rajaa harjoitus osoitteeseen `127.0.0.1`.

## Selkokielellä

Kontti on kuin erillinen huone, jolla on oma ovimerkintänsä. Porttiohjaus
rakentaa käytävän talon ovesta siihen huoneeseen. Ilman käytävää huoneeseen ei
pääse, vaikka huone olisi kuinka hyvin järjestetty.

## Teknisemmin

Muoto on `isäntä:kontti`. Esimerkiksi `-p 8080:80` tarkoittaa: kuuntele
isäntäkoneen porttia 8080 ja välitä liikenne kontin porttiin 80.

Kolme tavallista tapaa:

| Tapa | Merkitys |
| --- | --- |
| `-p 8080:80` | Julkaisee portin oletuksena kaikissa verkkoliitännöissä |
| `-p 127.0.0.1:8080:80` | Vain paikallinen liikenne, ei verkolle |
| `-p 80` | Docker valitsee satunnaisen isäntäportin |

Porttiohjaus on eri asia kuin palomuuri. Ohjaus välittää liikennettä, mutta
palomuurisäännöt voivat silti estää sen. Kontin sisällä palvelun pitää kuunnella
oikeaa rajapintaa: `127.0.0.1` kontin sisällä tarkoittaa vain konttia itseään,
ei isäntäkoneen näkymää.

## Käytännön esimerkki

```bash
docker run --rm -d --name demo -p 127.0.0.1:8080:80 nginx:alpine
curl -I http://127.0.0.1:8080
docker stop demo
```

Jos `curl` vastaa, ohjaus toimii. Jos yhteys kieltäytyy, tarkista järjestyksessä:
kuunteleeko palvelu kontissa oikeaa porttia, onko ohjaus oikein päin ja
estääkö palomuuri liikenteen.

## Yleisimmät virhekäsitykset

- **"Porttiohjaus ja palomuuri ovat sama asia."** Ohjaus välittää, palomuuri
  suodattaa. Molemmat voivat estää yhteyden.
- **"Kontin sisällä `localhost` tarkoittaa isäntäkonetta."** Se tarkoittaa
  konttia itseään.
- **"Portit voi vaihtaa vapaasti lennossa."** Porttiohjaus määritellään kontin
  käynnistyksen yhteydessä.

## Aiheeseen liittyvät käsitteet

Porttiohjaus liittyy konttiin, HTTP:hen ja terveystarkistukseen.

## Lähteet

- Dockerin verkko-ohje kuvaa porttien julkaisemisen ja välittämisen.
- Dockerin pakettisuodatuksen ohje selittää, miten palomuurisäännöt vaikuttavat
  julkaistuihin portteihin.
