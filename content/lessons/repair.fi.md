---
lang: fi
id: repair
slug: lopputehtava
title: "Korjaa linkki ja näytä taitosi"
goal: "Palauta oikea linkki menettämättä toista, tarkoituksella tehtyä muutosta."
status: published
---

## Riko vain harjoituksen linkki

Vaihda linkin href-arvoksi **#puuttuu**. Lisää kappaleeseen uusi haluamasi lause. Tallenna ja kokeile linkkiä selaimessa. Vertaa osoitteen loppua kohdeotsikon id-arvoon.

## Etsi toimiva kohta

Tämä komento näyttää viimeksi tallennetun version muuttamatta työtiedostoa.

```powershell
git show HEAD:index.html
```

Etsi oikea linkki ja korjaa vain se editorissa. Säilytä lisäämäsi lause. Tarkista muutos ennen tallennusta.

```powershell
git diff -- index.html
```

Kun vain uusi lause näkyy muutoksena, tallenna se Gitillä.

```powershell
git add -- index.html
git commit -m "Add trail note"
```

## Lopputehtävä

Tee uusi **retki.html** omalla otsikolla ja sisäisellä linkillä. Avaa se, muuta sitä ja tallenna Gitillä vain tämä uusi tiedosto. Näytä itsellesi muutos historiassa. Älä käytä omia yhteystietoja.

## Tarkista tulos

Linkki osoittaa taas oikeaan kohteeseen, lisätty lause säilyi ja löydät uuden tiedoston ensimmäisen version. Voit lopettaa tähän.

<details><summary>Tarvitsetko vihjeen?</summary><p>Vertaa href-arvoa id-arvoon. Tarkista, mikä tiedosto näkyy editorin välilehdellä.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Oikea pari on href=&quot;#kohde&quot; ja id=&quot;kohde&quot;. Valitse uusi tiedosto komennolla git add -- retki.html, tarkista git diff --cached ja tee commit. Näet viimeisen muutoksen komennolla git show --stat -1.</p></details>
