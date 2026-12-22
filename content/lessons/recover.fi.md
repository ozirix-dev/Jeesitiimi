---
lang: fi
id: recover
slug: lopputehtava
title: "Jäljitä virhe ja julkaise korjaus"
goal: "Osoita, missä vaiheessa muutos on, ja korjaa harjoitussivu hallitusti."
status: published
check: {"prompt":"Palautit aiemman julkaisun. Väärä kellonaika on yhä main-haarassa. Mitä tarvitaan vielä?","answer":2,"options":[["Odotan selaimen päivittymistä","Selaimen päivitys ei muuta lähdekoodia."],["Lopetan, kun julkinen sivu näyttää oikealta","Virhe voi palata seuraavan julkaisun mukana, koska lähde on yhä väärä."],["Korjaan lähteen ja tarkistan uuden julkaisun","Vie korjaus katselmoinnin kautta main-haaraan. Vertaa uutta julkaisua korjattuun versioon."]]}
---

## Harjoittele ensin paikallisesti

Vaihda tapaamisajaksi vahingossa 100. Tallenna vain editorissa. Katso paikallista sivua ja julkista sivua. Selvitä, miksi ne eroavat.

```powershell
git status -sb
git diff -- index.html
git show HEAD:index.html
```

Palauta editorissa oikea aika tallennetun version perusteella. Tarkista, ettei vertailuun jää tahattomia muutoksia. Älä julkaise harjoitusvirhettä.

## Lopputehtävä

Lisää nyt uusi lähtöpaikka kuvitteelliselle retkelle. Tee oma haara, tarkista muutos, vie se katselmointiin, yhdistä ja varmista uusi julkaisu. Kirjaa itsellesi neljä havaintoa: paikallinen tiedosto, Gitin tallennus, GitHubin main ja valmis verkkosivu.

Jos julkaisit väärän tekstin, tee uusi korjaava muutos samojen tarkistusten kautta. Aiemman Cloudflare-julkaisun [palauttaminen](https://developers.cloudflare.com/pages/configuration/rollbacks/) on erillinen toimi, joka ei itsessään korjaa lähdetiedostoja.

## Tarkista tulos

Uusi lähtöpaikka näkyy toisessa selainistunnossa. Osaat osoittaa viimeisen vaiheen, jossa virheellinen kellonaika näkyi.

<details><summary>Tarvitsetko vihjeen?</summary><p>Tarkista ensin tiedoston ja Gitin ero, sitten GitHubin kohdehaara ja Cloudflaren tuotantoversio.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Pelkkä tallennus muutti vain paikallista tiedostoa. Toista päivitys uuden haaran kautta. Jos GitHub on ajan tasalla mutta tuotanto ei, katso julkaisun tila ja valittu haara ennen uusia muutoksia.</p></details>

## Sovella taitoa ylläpitäjänä

Olet työvuorossa, kun järjestäjä ilmoittaa väärästä lähtöajasta. Tavoite on **kello 11**. Alla on kuvitteellinen tilanne. Voit ratkaista sen ilman palvelutilejä.

- Tallennettu tiedosto näyttää aikaa 11. Komento git diff HEAD on tyhjä.
- Paikallisen main-haaran viimeinen tallennus on **b72ac41**, aika 11.
- GitHubin main näyttää samaa tunnistetta **b72ac41**.
- Tuotannossa viimeisin onnistunut julkaisu on **a31df62**, aika 10. Uudempi julkaisu epäonnistui, koska valitusta kansiosta puuttui index.html.

Kirjoita seuraavalle ylläpitäjälle kolme lausetta. Kerro, missä muutos näkyy viimeisen kerran, mitä tarkistaisit seuraavaksi ja millä osoitat korjauksen onnistuneen. Älä muuta oikean sivuston asetuksia.

<details><summary>Vertaa omaa tilanneviestiäsi malliin</summary><p>Oikea aika on GitHubin main-haarassa versiossa b72ac41, mutta tuotannossa on yhä a31df62. Vertaan epäonnistuneen julkaisun tuloshakemistoa index.html-tiedoston sijaintiin kyseisessä versiossa. Korjauksen jälkeen tarkistan onnistuneen tuotantojulkaisun tunnisteen ja avaan varsinaisen sivun toisessa selainistunnossa nähdäkseni ajan 11.</p></details>

**Vaihda yhtä tietoa.** Jos GitHubin main näyttääkin versiota a31df62, mitä tarkistat ensin?

<details><summary>Tarkista päättelysi</summary><p>Tarkista, mihin etärepoon ja haaraan muutos lähetettiin ja yhdistettiinkö ehdotus. Tuotantoon asti ulottuvaa vikaa ei voi vielä päätellä. Paikallinen tallennus on viimeinen varma havainto.</p></details>
