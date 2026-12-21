---
lang: fi
id: recover
slug: lopputehtava
title: "Jäljitä virhe ja julkaise korjaus"
goal: "Osoita, missä vaiheessa muutos on, ja korjaa harjoitussivu hallitusti."
status: published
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
