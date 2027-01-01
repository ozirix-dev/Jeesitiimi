---
id: proxy
lang: fi
title: Välityspalvelin
summary: Välityspalvelin vastaanottaa pyynnön ja voi välittää sen eteenpäin. Se voi välimuistittaa, suodattaa tai piilottaa alkuperäisen palvelimen.
status: published
level: intermediate
topics:
  - internet
synonyms:
  - proxy
  - välityspalvelin
  - forward proxy
related:
  - http
  - dns
  - cd
sources:
  - title: MDN – Proxy servers and tunneling
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling
  - title: Cloudflare – What is a reverse proxy?
    url: https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Välityspalvelin on palvelin, joka vastaanottaa pyynnön ja välittää sen eteenpäin
toiselle palvelimelle. Pyynnön tekijä ei välttämättä puhu suoraan kohteelle.

## Selkokielellä

Välityspalvelin on kuin vastaanottovirkailija. Hän ottaa viestin vastaan ja vie
sen eteenpäin. Lähettäjän ei tarvitse tietää, kuka lopulta vastaa.

## Teknisemmin

Kaksi päätyyppiä:

| Tyyppi | Kuka käyttää | Tehtävä |
| --- | --- | --- |
| Edestävä välitys (forward proxy) | Asiakas | Suodatus, välimuisti, anonymiteetti |
| Taustavälitys (reverse proxy) | Palvelin | Kuormanjako, TLS, välimuisti, suojaus |

Cloudflare toimii tyypillisesti taustavälityksenä: käyttäjä puhuu Cloudflaren
kanssa, ja Cloudflare puhuu alkuperäpalvelimen kanssa. Tämä mahdollistaa TLS:n,
välimuistin ja suojauksen ilman, että alkuperäpalvelinta muutetaan.

Välitys voi muuttaa pyyntöä. Otsakkeet, kuten `X-Forwarded-For`, kertovat
alkuperäisen asiakkaan osoitteen. Näihin ei pidä luottaa sokeasti, koska asiakas
voi lähettää saman otsakkeen itse.

## Käytännön esimerkki

```bash
curl -sI https://jeesitiimi.com | grep -i "server\|cf-ray"
```

Jos näet Cloudflaren tunnisteet, vastaus tuli välityksen kautta. Tämä auttaa
ymmärtämään, miksi palvelimen lokit eivät näytä käyttäjän oikeaa osoitetta.

## Yleisimmät virhekäsitykset

- **"Välitys on sama kuin VPN."** VPN salaa liikenteen ja siirtää sen toiseen
  verkkoon. Välitys on HTTP-tason toiminto.
- **"Välitys on aina turvallinen."** Välityspalvelin näkee liikenteen. Sen
  luotettavuus on ratkaiseva.
- **"Otsakkeisiin voi luottaa."** Vain jos välitys on itse asetettu lisäämään ne.

## Aiheeseen liittyvät käsitteet

Välityspalvelin liittyy HTTP:hen, DNS:ään ja jatkuvaan toimitukseen.

## Lähteet

- MDN:n välityspalvelinohje kuvaa edestä­vän välityksen ja tunnelit.
- Cloudflaren ohje kuvaa taustavälityksen tehtävän.
