---
lang: fi
id: board-demo
slug: portti-d
title: "Ota käyttöön uusi portti D"
goal: "Vie vaatimusmuutos linkistä suodatukseen ja hyväksymisnäyttöön asti."
status: published
check:
  prompt: "Mikä erottaa tyhjän D:n tuntemattomasta portista?"
  answer: 2
  options:
    - ["Molemmat näyttävät aina kaiken.","Se peittäisi D:n puuttumisen lukijasta."]
    - ["Tuntematon näyttää tyhjän listan.","Sovittu varavalinta on kaikki lähdöt."]
    - ["D näyttää tyhjän listan, tuntematon kaikki lähdöt.","Sallittu valinta säilyy ilman rivejäkin."]
---

## Itsenäinen näyttö

Asemalle avataan portti D. Lisää ensin testit osoitteelle #gate=D ja tyhjälle D:lle. Päivitä lukija ja navigaatio. Tallenna tyhjän portin havainto. Lisää sen jälkeen lähtö 09:00, D, Birch. Päivitä odotukset sekä yksittäiselle portille että kaikkien listalle.

Luovuta muokattu tiedosto ja kokeet. Tee kierros 320 pikselin leveydellä, näppäimistöllä sekä selaimen paluu- ja etenemistoiminnoilla. Mallitiedosto ratkaisee alkuperäiset portit A–C.

## Tarkista tulos

Varmista viisi lähtöä kaikkien näkymässä ja yksi D:ssä. Osoita myös, että vanha B-linkki toimii edelleen. Kerro, mitä et kokeillut avustavilla teknologioilla.

<details><summary>Vertaa malliratkaisuun</summary><p>Birch sijoittuu Marshin ja Pinen väliin. D:n ja B:n yhdistelmä palauttaa kaikki viisi. Pelkkä PASS alkuperäisillä testeillä ei osoita uutta D-vaatimusta.</p></details>
