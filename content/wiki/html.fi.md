---
id: html
lang: fi
title: HTML
summary: "HTML kuvaa sivun rakenteen: mikä on otsikko, mikä kappale ja mikä linkki. Selaimen esitys tulee erikseen CSS:stä."
status: published
level: beginner
topics:
  - programming
synonyms:
  - HTML
  - merkintäkieli
  - hypertext markup language
related:
  - css
  - link-target
  - file-extension
sources:
  - title: "MDN – HTML: HyperText Markup Language"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML
  - title: WHATWG – HTML Living Standard
    url: https://html.spec.whatwg.org/multipage/
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

HTML on merkintäkieli, joka kuvaa verkkosivun rakenteen. Se kertoo, mitkä osat ovat
otsikoita, kappaleita, linkkejä ja lomakekenttiä.

## Selkokielellä

HTML on kuin talon pohjapiirros. Se kertoo, missä on seinä ja missä ovi. Se ei
kerro, minkä värinen maali on; se on CSS:n asia.

## Teknisemmin

```html
<article>
  <h1>Ulkoinen levy ei näy</h1>
  <p>Aloita kaapelista ja levykirjaimesta.</p>
  <a href="#tarkistus">Siirry tarkistukseen</a>
</article>
```

Tärkeitä periaatteita:

| Periaate | Merkitys |
| --- | --- |
| Semantiikka | Elementti kuvaa tarkoitusta, ei ulkoasua |
| Yksi `h1` | Sivulla on yksi pääotsikko |
| Otsikkotasot | `h2` ja `h3` jäsentävät sisältöä loogisesti |
| Vaihtoehtoinen teksti | Kuvalla on `alt`-teksti |
| Lomakkeen nimilaput | Jokaisella kentällä on nimi |

Selain muodostaa rakenteesta saavutettavuuspuun, jota ruudunlukija käyttää.
Väärä rakenne tekee sivusta vaikean myös silloin, kun se näyttää hyvältä.

## Käytännön esimerkki

```html
<label for="haku">Etsi ohjetta</label>
<input id="haku" type="search" name="q" />
```

Nimilappu yhdistää tekstin ja kentän. Ilman sitä ruudunlukija ei kerro, mitä
kenttään kuuluu.

## Yleisimmät virhekäsitykset

- **"HTML määrittelee ulkoasun."** Ulkoasu on CSS:n asia. HTML määrittelee
  merkityksen.
- **"`div` sopii kaikkeen."** Semanttinen elementti kertoo enemmän sekä
  selaimelle että avustavalle teknologialle.
- **"Otsikkotaso on visuaalinen valinta."** Se on rakenteellinen valinta.
  Visuaalisen koon voi säätää CSS:llä.

## Aiheeseen liittyvät käsitteet

HTML liittyy CSS:ään, linkin kohteeseen ja tiedostopäätteeseen.

## Lähteet

- MDN:n HTML-osio kuvaa elementit ja käytännöt.
- WHATWG:n standardi on HTML:n kanoninen määritelmä.
