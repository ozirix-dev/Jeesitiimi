---
lang: fi
id: loan-ui
slug: lainapolku
title: "Yhdistä lomake palvelimen palauttamaan tilaan"
goal: "Varmista, että käyttäjä näkee sekä onnistumisen että varastopulan oikeilla saldoilla."
status: published
check:
  prompt: "Mikä osoittaa hylkäyksen näkyvän oikein vanhassa välilehdessä?"
  answer: 2
  options:
    - ["Painike palaa käyttöön.","Se ei kerro tietokannan tilasta."]
    - ["Asiakas vähentää määrät etukäteen.","Hylkäys voisi jättää näkyviin väärät luvut."]
    - ["Ilmoitus kertoo varastopulasta ja saldo vastaa palvelinta.","Myös vanha näkymä päivittyy vastauksen mukana."]
---

## Harjoitus

Korjaa CLIENT-osan TODO 3. Käytä molemmissa numerokentissä valueAsNumber-ominaisuutta. Säilytä palvelimen oma tarkistus. Tutki, miten request lukee vastauksesta state-olion ja päivittää käyttöliittymän myös hylkäyksen jälkeen.

Käynnistä **python loans.py** ja avaa sama palvelu kahteen välilehteen. Vaihda toinen englanniksi. Kokeile ensimmäisessä ensin 2 ja 2, sitten 2 ja 1. Kokeile toisessa 1 ja 1 ilman päivitystä. Tarkista numerot ja palaute jokaisen vaiheen jälkeen.

## Tarkista tulos

Tallenna vastaukset muodossa koodi, teltat, lamput ja lainat. Päivitä molemmat välilehdet. Jos vastaus katoaisi matkalla, miksi asiakkaan ei kannata lähettää samaa lainausta heti uudestaan?

<details><summary>Vertaa malliratkaisuun</summary><p>Odotukset ovat (409, 3, 1, 0), (201, 1, 0, 1) ja (409, 1, 0, 1). Palvelu ei tunnista uusintapyyntöjä. Jos tulos on epäselvä, tarkista tila ja selvitä alkuperäinen kirjaus ennen uutta yritystä.</p></details>

[Lue lisää · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
