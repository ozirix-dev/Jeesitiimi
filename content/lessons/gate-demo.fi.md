---
lang: fi
id: gate-demo
slug: naytto
title: "Tee julkaisukatselmus"
goal: "Osoitat testein, ettei uusi päätös riipu harjoituksen alkuperäisistä versionumeroista."
status: published
check:
  prompt: "Mitä poistumiskoodi 0 todistaa tässä?"
  answer: 0
  options:
    - ["Kaikki määritellyt odotukset toteutuivat.","Myös odotettu esto on läpäissyt testi."]
    - ["Julkaisu tapahtui oikeassa ympäristössä.","Ohjelma laskee vain päätöksiä."]
    - ["Palautus onnistuu kaikissa tilanteissa.","Testit kattavat rajatun määrän tapauksia."]
---

## Itsenäinen näyttö

Lisää cases-taulukkoon kaksi tapausta muuttamatta aiempia. Vaihda ehdokas, paketti ja esikatselu versioon r9 ja live versioon r8. Jätä ensin hyväksyntä vanhaan arvoon. Hyväksy toisessa r9 ja simuloi vahvistettu vika.

Kirjaa odotukset ennen ajoa. Suorita komennot, liitä tulokset ja perustele päätökset. Nimeä vastuuhenkilön rooli ja yksi keskeytysehto oikeaa julkaisua varten.

```powershell
node pipeline.mjs --test
$LASTEXITCODE
```

## Tarkista tulos

Vaadi 14 läpäissyttä testiä ja poistumiskoodi 0. Vertaa ratkaisua 12 perustestin malliin. Varmista, että oma lisätestisi jäisi punaiseksi, jos palautusversio olisi vakio r6.

<details><summary>Vertaa malliratkaisuun</summary><p>Ensimmäinen päätös on BLOCK approval. Toisessa päätös on ROLLBACK r8. Päivystäjä tarkistaa yhteensopivuuden ja pysäyttää palautuksen, jos vanha sovellus ei osaa lukea nykyistä tietokantaa.</p></details>

[Lue lisää · nodejs.org](https://nodejs.org/api/test.html)
