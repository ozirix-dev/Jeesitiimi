---
id: http
lang: fi
title: HTTP
summary: "HTTP määrittelee, miten selain ja palvelin keskustelevat: mitä pyydetään, mitä vastataan ja mitä tilakoodi tarkoittaa."
status: published
level: beginner
topics:
  - internet
synonyms:
  - http
  - verkkoprotokolla
  - hypertext transfer protocol
related:
  - dns
  - health-check
  - port-mapping
sources:
  - title: RFC 9110 – HTTP Semantics
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - title: MDN – HTTP response status codes
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

HTTP on protokolla, joka määrittelee pyynnön ja vastauksen merkityksen
verkkosivulla. Se kertoo, mitä pyydetään, miten pyyntöön vastataan ja mitä
tilakoodi tarkoittaa.

## Selkokielellä

HTTP on kuin tilauslomake. Asiakas kirjoittaa, mitä haluaa. Palvelin vastaa
joko tavaralla tai ilmoituksella siitä, miksi tavaraa ei tule. Tilakoodi on
vastauksen lyhyt selitys.

## Teknisemmin

Pyyntö sisältää metodin, kohteen ja otsakkeet. Yleisimmät metodit:

| Metodi | Merkitys |
| --- | --- |
| `GET` | Hae sisältö |
| `POST` | Lähetä käsiteltäväksi |
| `PUT` | Korvaa kohde |
| `PATCH` | Muuta kohdetta osittain |
| `DELETE` | Poista kohde |
| `HEAD` | Hae vain otsakkeet |

Tilakoodit jaetaan luokkiin:

| Luokka | Merkitys |
| --- | --- |
| 2xx | Onnistui |
| 3xx | Uudelleenohjaus |
| 4xx | Virhe pyynnössä |
| 5xx | Virhe palvelimessa |

HTTP on tilaton: jokainen pyyntö on itsenäinen, ellei istuntoa ylläpidetä
erikseen evästeillä tai tunnuksilla. HTTPS on sama protokolla TLS-salauksella.

## Käytännön esimerkki

```bash
curl -I https://jeesitiimi.com
```

Vastauksen ensimmäinen rivi kertoo tilakoodin, esimerkiksi `HTTP/2 200`. Jos
näet `301` tai `308`, sivu ohjataan toiseen osoitteeseen. Jos näet `404`,
polkua ei löydy. Jos näet `500`, virhe on palvelimessa.

Tämä erottaa vian sijainnin nopeasti: DNS antaa osoitteen, HTTP kertoo, mitä
osoitteesta vastattiin.

## Yleisimmät virhekäsitykset

- **"404 tarkoittaa, että palvelin on rikki."** Se tarkoittaa, että pyydettyä
  polkua ei löytynyt. Palvelin voi olla täysin kunnossa.
- **"HTTP ja HTTPS ovat eri protokollia."** HTTPS on HTTP:n päällä toimiva
  salattu yhteys.
- **"Tilakoodi kertoo kaiken."** Sama koodi voi syntyä eri syistä.

## Aiheeseen liittyvät käsitteet

HTTP liittyy DNS:ään, terveystarkistukseen ja porttiohjaukseen.

## Lähteet

- RFC 9110 määrittelee HTTP:n semantiikan.
- MDN:n tilakoodisivu listaa koodit ja niiden merkitykset.
