---
lang: fi
id: ttl-clock
slug: valimuisti
title: "Laske TTL:n vaikutus"
goal: "Perustele kahden nimipalveluvastauksen ero kellonaikojen avulla."
status: published
check:
  prompt: "Mistä ajanlasku alkaa tässä tapauksessa?"
  answer: 1
  options:
    - ["Tietueen muuttamisesta","A ei vielä saanut uutta vastausta."]
    - ["Vanhan vastauksen tallennuksesta","A tallensi tiedon ennen vaihtoa."]
    - ["Ensimmäisestä vikailmoituksesta","Havaintohetki ei muuta tallennusaikaa."]
---

## Harjoitus

Lokin ratkaisin A tallensi vanhan vastauksen kello 09.58 UTC. Vanha TTL oli 600 sekuntia. Nimi vaihtui kello 10.00 ja uuden vastauksen TTL on 300 sekuntia. Laske vanhan vastauksen tavallinen voimassaolon päättymisaika.

Arvioi kello 10.03 havaittu ero. Oleta tässä, että välimuisti noudattaa täsmälleen saatua TTL-arvoa.

## Tarkista tulos

Perustele miksi uusi 300 sekunnin arvo ei lyhennä jo tallennetun vastauksen elinikää takautuvasti. Oikeassa verkossa paikalliset välimuistit voivat käyttäytyä eri tavoin.

<details><summary>Vertaa malliratkaisuun</summary><p>600 sekuntia on kymmenen minuuttia. A voi vastata vanhalla tiedolla kello 10.08 asti. Kello 10.03 jäljellä on viisi minuuttia.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/)
