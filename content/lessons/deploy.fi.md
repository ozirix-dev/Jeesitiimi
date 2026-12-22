---
lang: fi
id: deploy
slug: paivitys
title: "Seuraa päivitystä verkkoon"
goal: "Erota hyväksytty GitHub-muutos valmiista Cloudflare-julkaisusta."
status: published
check: {"prompt":"GitHubin main näyttää uutta aikaa. Julkisella sivulla on vanha. Mikä on seuraava tarkistus?","answer":0,"options":[["Vertaan tuotantojulkaisun tunnistetta main-haaraan","Tarkista julkaisun tila ja osoite. Esikatselu ja tuotanto voivat näyttää eri versioita."],["Teen saman muutoksen uudelleen","Muutos on jo main-haarassa. Uusi tallennus voi vaikeuttaa syyn selvittämistä."],["Tarkistan vain esikatselulinkin","Esikatselu kertoo kokeiluhaaran tuloksen. Tarvitset myös tuotannon tiedot."]]}
---

## Yhdistä tarkistettu muutos

Tee tämä vain omassa harjoitusprojektissa. Varmista, että muutosehdotus koskee oikeaa repoa ja main-haaraa. Jos tarkistus on kesken tai estetty, pysähdy.

1. Yhdistä hyväksyttävissä oleva harjoitusmuutos GitHubissa valitsemalla **Merge pull request** ja vahvista.
2. Katso main-haaran uusimman version tunniste. Siirry Cloudflaren projektin **Deployments**-näkymään ja etsi tätä vastaava tuotantojulkaisu.
3. Kun julkaisu on onnistunut, avaa projektin tavallinen pages.dev-osoite. Tarkista kellonaika. Vertaa esikatselun ja tuotannon osoitteita.

## Päivitä oma työsi

Kun työkansiossa ei ole keskeneräisiä muutoksia, siirry takaisin main-haaraan ja hae päivitys ilman automaattista yhdistämistä eriytyneeseen historiaan.

```powershell
git switch main
git pull --ff-only
git log -1 --oneline
```

## Tarkista tulos

Näet saman version paikallisessa main-haarassa ja GitHubissa. Julkisella sivulla näkyy uusi kappale.

<details><summary>Tarvitsetko vihjeen?</summary><p>Julkaisu voi olla vielä jonossa, vaikka yhdistäminen onnistui.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Jos teksti puuttuu, tarkista viimeisimmän onnistuneen tuotantojulkaisun tunniste ja osoite. Jos pull pysähtyy, selvitä syy ennen jatkamista. Älä pakota päivitystä.</p></details>
