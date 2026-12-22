---
lang: fi
id: patch
slug: pieni-korjaus
title: "Erota linkin ja laskennan korjaukset"
goal: "Tee kaksi itsenäisesti katselmoitavaa muutosta."
status: published
check:
  prompt: "Miksi tarkistaa tekstimuoto ennen muunnosta?"
  answer: 2
  options:
    - ["Muunnos poistaa väärän linkin.","Osoitteen kohde on HTML-rakenteessa."]
    - ["Numeromuunnos päivittää lomakkeen.","Vasta tekstiin kirjoittaminen päivittää tuloksen."]
    - ["04 ja 4e0 voivat muuttua samaksi luvuksi kuin 4.","Pelkästä luvusta ei enää näe alkuperäistä kirjoitusasua."]
---

## Harjoitus

Vaihda ensin linkin href ja otsikon id vastaamaan vanhaa kirjanmerkkiä. Pidä teksti Trail details ennallaan. Tarkista git diff ja tallenna vain tämä muutos omana commitinaan.

Tarkista seuraavaksi trimmatun tekstin muoto ennen numeromuunnosta. Hyväksy täsmälleen yksi numero väliltä 1–9. Näytä Invalid ja poistu käsittelijästä virhetilanteessa. Salli viimeinen paikka. Testaa ja tallenna toisena commitina.

```bash
git diff -- expedition.html
git add expedition.html
git commit -m "Restore the route bookmark"
```

## Tarkista tulos

Tarkista kahden viimeisen muutoksen sisältö komennoilla git log -2 --oneline ja git show HEAD. Mieti, miten katselmoija voisi hyväksyä pelkän linkkikorjauksen.

<details><summary>Vertaa malliratkaisuun</summary><p>Linkki viittaa arvoon #route ja otsikon id on route. Ehto /^[1-9]$/.test(raw) rajaa muodon. Kelvolliselle syötteelle count &lt;= 4 ratkaisee saatavuuden.</p></details>
