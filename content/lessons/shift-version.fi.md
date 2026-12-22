---
lang: fi
id: shift-version
slug: ehdollinen-kirjoitus
title: "Sido version tarkistus kirjoitukseen"
goal: "Varmista, ettei vanhentunut päivitys muuta ryhmää eikä nosta versionumeroa."
status: published
check:
  prompt: "Miksi lukko yksin ei riitä?"
  answer: 2
  options:
    - ["Lukko tyhjentää versionumeron.","Rivin sisältö muuttuu vain kirjoitettaessa."]
    - ["Lukko estää GET-pyynnöt pysyvästi.","Lukko vapautuu käsittelyn jälkeen."]
    - ["Käyttäjä voi toimia aiemmin luetun tilan perusteella.","Pyynnöt voivat saapua yksi kerrallaan ja käyttää silti samaa versiota."]
---

## Harjoitus

Muuta TODO 2:ssa UPDATE-lauseen ehtoa. Kohteena on vuoro 1, jonka tietokantaan tallennetun version pitää vastata pyynnön versiota. Sido team ja version paikkamerkkeihin niiden esiintymisjärjestyksessä. Kasvata numeroa samassa lauseessa.

Tarkastele rowcount-arvoa. Tässä harjoituksessa rivi 1 on aina olemassa. Nolla muuttunutta riviä tarkoittaa ristiriitaa. Säilytä vastaus 409 ja stale. Handler liittää vastaukseen tuoreen tilan.

Tee vastakoe vaihtamalla hetkeksi ehto aina todeksi omassa kokeilukopiossa. Pidä parametreja edelleen kaksi. Palauta toimiva ehto.

## Tarkista tulos

Aja testi molemmilla versioilla. Oikealla ehdolla myös ristiriidan jälkeinen GET näyttää sinisen ryhmän ja version 1. Vasta vahvistettu uusi pyyntö saa version 2. Palvelin käsittelee tilamuutokset lukon alla. Tämä koe koskee vanhentuneita lukutietoja.

<details><summary>Vertaa malliratkaisuun</summary><p>Käytä WHERE id=1 AND version=? sekä parametriparia (data["team"], data["version"]). Vanha pyyntö ei löydä vastaavaa riviä. Pelkkä lukko ei kerro, minkä version selain näki ennen pyyntöä.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409)
