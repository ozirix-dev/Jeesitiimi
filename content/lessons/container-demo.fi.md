---
lang: fi
id: container-demo
slug: naytto
title: "Todista toimivuus ja pysäytä palvelu"
goal: "Luovutat toiselle ylläpitäjälle toistettavan tarkistuksen ja hallitun pysäytyksen."
status: published
check:
  prompt: "Mikä tieto muuttuu uudessa kokeessa?"
  answer: 2
  options:
    - ["Kontin käyttäjätunnus.","Porttivalinta ei muuta prosessin käyttäjää."]
    - ["Terveystarkistuksen polku.","Valmiustiedoston sijainti säilyy ennallaan."]
    - ["Isäntäkoneelta käytetty URL.","Selaimen tulee käyttää uutta porttia 18081."]
---

## Itsenäinen näyttö

Tee omaan tiedostokopioosi uusi porttiohjaus isäntäkoneen vapaaseen porttiin 18081. Säilytä sisäinen portti ja käynnistä muutettu harjoitus samalla projektinimellä. Tarkista mittaus, etusivun sisältö ja käyttäjä uudelleen. Kirjaa tulokset, kuvan nimi ja päivämäärä.

Pysäytä vain oma harjoitus alla olevilla komennoilla. Jos et ajanut palvelua, rajaa näyttö määrityksen katselmointiin. Vertaa lopuksi ratkaisuasi ladattavaan malliin, joka käyttää alkuperäistä isäntäporttia.

```powershell
docker compose -p jtstation7 -f service.yaml stop
docker compose -p jtstation7 -f service.yaml ps -a
```

## Tarkista tulos

Näytä molemmat osoitteet ja tarkista pysäytyksen jälkeen tila sekä paluukoodi. Odota tulosta `Exited (0)`. Jos koodi on 137, tarkista loki ja selvitä, ehtikö ohjelma käsitellä pysäytyspyynnön ennen aikakatkaisua. Pelkkä koodi ei kerro lopetuksen syytä. Nimeä yksi syy, miksi tätä harjoituspalvelinta ei tule julkaista internetiin.

<details><summary>Vertaa malliratkaisuun</summary><p>Muutos koskee vain porttia 18080 → 18081 ja ulkoista testiä. Sisäinen tarkistus käyttää edelleen porttia 8080. Palvelin käsittelee SIGTERM-pyynnön, sulkee kuunteluyhteyden ja päättyy koodiin 0. Pythonin harjoituspalvelin on tarkoitettu vain paikalliskäyttöön.</p></details>

[Lue lisää · docs.docker.com](https://docs.docker.com/reference/cli/docker/container/stop/)
