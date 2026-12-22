---
lang: fi
id: handover
slug: naytto
title: "Luovuta tarkistettava muutos"
goal: "Osoita, milloin ristiriidan voi ratkaista itsenäisesti ja milloin tarvitaan päätös."
status: published
check:
  prompt: "Molemmat haarat muuttavat samaa kellonaikaa. Mikä ratkaisee valinnan?"
  answer: 2
  options:
    - ["Uusin tallennusaika","Tallennusjärjestys ei määritä aikataulupäätöstä."]
    - ["Aina main-haara","Haaran nimi ei anna päätökselle etusijaa."]
    - ["Vahvistettu vaatimus ja sitä vastaava testi","Kirjaa päätöksen peruste ja varmista lopputulos sitä vasten."]
---

## Tee katselmointimuistio

Anna seuraavalle ylläpitäjälle kolme tietoa. Nimeä kummankin haaran tarkoitus, osoita lopullinen sisältö ja kerro, miten toinen voi toistaa tarkistuksen. Käytä harjoitusrepon todellista tallennustunnistetta.

```powershell
git log -1 --oneline
git diff HEAD^1 HEAD -- route.txt
git diff HEAD^2 HEAD -- route.txt
```

## Lopputehtävä

Seuraavalla retkellä yhteinen aika on 10:30. Kuljetus siirtää lähtöä aikaan 11:00, mutta opas vaihtaa samaksi ajaksi 10:45. Portti B ei muutu. Kummallakaan päätöksellä ei ole sovittua etusijaa.

Kirjoita ennen mallin avaamista, voitko ratkaista tilanteen heti. Muotoile yksi täsmällinen kysymys järjestäjälle. Saat sen jälkeen vastauksen **kuljetuksen aika on sitova**. Kirjoita hyväksyttävä rivi ja päivitä edellisen jakson testiä vastaava ehto.

## Arvioi oma näyttö

Osaat tehtävän itsenäisesti, jos pystyt osoittamaan molempien haarojen erot. Osaat soveltaa, jos tunnistat lisäksi puuttuvan päätöksen ja muutat testiä sen perusteella. Säilytä harjoitus paikallisesti. Sitä ei tarvitse lähettää kenellekään.

<details><summary>Vertaa malliratkaisuun</summary><p>Kysy, kumpi lähtöaika on vahvistettu ja kuka vastaa päätöksestä. Vasta vahvistuksen jälkeen odotettu rivi on start=11:00 | gate=B. Testaa edelleen sekä rivimäärä että sisältö. Liitä perusteluun tieto kuljetuksen sitovasta ajasta.</p></details>
