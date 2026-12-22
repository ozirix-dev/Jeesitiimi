---
lang: fi
id: repair
slug: lopputehtava
title: "Korjaa linkki ja näytä taitosi"
goal: "Palauta oikea linkki menettämättä toista, tarkoituksella tehtyä muutosta."
status: published
check: {"prompt":"Vaihdoit rikkinäisen linkin ja kirjoitit uuden lauseen. Miten palautat vain linkin?","answer":0,"options":[["Vertaan aiempaan versioon ja korjaan href-arvon","Tarkista git diff. Kun uusi lause on ainoa ero, kokeile vielä linkkiä selaimessa."],["Korvaan koko tiedoston vanhalla versiolla","Menettäisit samalla uuden lauseen. Poimi vanhasta vain tarvitsemasi kohta."],["Muutan linkin näkyvän tekstin","Linkin teksti ei määrää kohdetta. Vertaa href-arvoa kohdeotsikon tunnisteeseen."]]}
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

## Sovella taitoa katselmoinnissa

Työpari pyytää tarkistamaan muutoksen. Tavoite on vaihtaa vain linkin teksti. Kohdeotsikon tunniste on edelleen **kohde**. Lue vertailu ennen vastauksen avaamista.

```diff
-<a href="#kohde">Katso kohde</a>
+<a href="#retki">Avaa reittikuvaus</a>
```

Kirjoita kaksi lausetta työparille. Yksilöi tahaton muutos ja ehdota testiä, joka todistaa sekä tekstin että linkin toimivuuden.

<details><summary>Vertaa palautettasi malliin</summary><p>Uusi teksti on oikein, mutta href vaihtui samalla arvoon #retki ilman vastaavaa kohdetta. Säilytä teksti, palauta href arvoon #kohde ja tarkista selaimessa, että Avaa reittikuvaus vie oikeaan otsikkoon.</p></details>

**Vaihda yhtä tietoa.** Entä jos työpari vaihtoi myös kohdeotsikon tunnisteen arvoon retki?

<details><summary>Tarkista päättelysi</summary><p>Uusi linkki voi silloin toimia. Muutos ylittää silti pyynnön ja vanhat #kohde-linkit voivat rikkoutua. Selvitä tunnisteen vaihdon tarve ennen hyväksymistä.</p></details>
