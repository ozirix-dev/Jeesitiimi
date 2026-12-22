---
lang: fi
id: matrix
slug: testimatriisi
title: "Laadi hyväksymismatriisi"
goal: "Todista käyttöliittymän ja tulostyypin toiminta muuttuneella kapasiteetilla."
status: published
check:
  prompt: "Mikä on vahvin näyttö korjauksesta?"
  answer: 0
  options:
    - ["Sama rajatesti epäonnistuu ennen ja onnistuu jälkeen","Muuttujat pysyvät samoina ja korjauksen vaikutus näkyy."]
    - ["Ohjelma kääntyy","Myös virheellinen vertailu voi kääntyä."]
    - ["Kaksi tavallista tapausta toimii","Raja voi silti rikkoutua."]
---

## Itsenäinen näyttö

Muuta retken kapasiteetiksi kolme. Määrittele odotukset syötteille 0, 2, 3, 4, 3e0 ja välilyönnein ympäröidylle kolmoselle. Tee ennuste ensin, kirjaa havainto vasta sen jälkeen.

Kokeile syöttää virhearvo heti onnistuneen pyynnön perään. Luovuta muutos, matriisi ja yksi selitys sille, miksi tyyppitarkistus ei riitä.

## Tarkista tulos

Jokaisesta tapauksesta on tallessa syöte, odotettu kind ja havainto. Kerro mitä muuttaisit, jos ryhmäkoko 10 sallittaisiin.

<details><summary>Vertaa malliratkaisuun</summary><p>Tulokset ovat invalid, ok ja yksi jäljellä, ok ja nolla jäljellä, full, invalid ja ok. Kymmenen vaatisi myös kirjoitusasun ja ylärajan tarkistusten uusimista.</p></details>
