---
lang: fi
id: restore-time
slug: mittaa-palautus
title: "Laske aikarajat ja tietohävikki"
goal: "Vertaat harjoituksen lopputulosta kahteen ennalta sovittuun tavoitteeseen."
status: published
check:
  prompt: "Kuinka pitkään kirjoittaminen oli estetty harjoituksessa?"
  answer: 2
  options:
    - ["Kuusi minuuttia.","Se on palautustyön kesto havaitsemisesta alkaen."]
    - ["Kaksitoista minuuttia.","Kopion syntyhetki edeltää katkoa."]
    - ["Kahdeksan minuuttia.","Mittaus alkaa kello 09.14."]
---

## Harjoitus

Sovi tässä harjoituksessa enintään kahden minuutin tietohävikki (RPO) ja enintään kymmenen minuutin käyttökatko (RTO). Katko alkaa kirjoitusten pysäytyksestä ja päättyy esimerkissä hyväksyttyyn tarkistukseen. Laske ensin pelkän kopion ikä katkon alussa. Laske sitten katkon kesto ja erikseen palautustyöhön käytetty aika.

Vertaa palautettuja varauksia kaikkiin vahvistettuihin tapahtumiin. Perustele, kumpaa tavoitetta tapahtumien toisto auttaa.

## Tarkista tulos

Erota neljän minuutin ikäinen kopio todellisesta hävikistä. Tässä suljetussa aineistossa tunnet kaikki hyväksytyt kirjoitukset.

<details><summary>Vertaa malliratkaisuun</summary><p>Katko kestää 09.14–09.22 eli kahdeksan minuuttia. Työ kestää kuusi minuuttia. Pelkkä kopio jättäisi C:n ja D:n pois. Täydellisen lokin toiston jälkeen vahvistettuja varauksia ei puutu, joten molemmat harjoitustavoitteet täyttyvät.</p></details>
