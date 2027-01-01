---
id: terminal
lang: fi
title: Pääte
summary: Pääte on ikkuna, jossa annetaan tekstikomentoja. Se näyttää komennon tulosteen ja paluukoodin sijaan yleensä tekstin.
status: published
level: beginner
topics:
  - windows-linux-macos
synonyms:
  - terminal
  - pääte
  - komentorivi
related:
  - pipeline
  - exit-code
  - file-extension
sources:
  - title: Microsoft – PowerShell documentation
    url: https://learn.microsoft.com/en-us/powershell/
  - title: POSIX – Shell Command Language
    url: https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Pääte on tekstipohjainen käyttöliittymä, jossa komennot annetaan kirjoittamalla.
Se on sama asia kuin komentoriviympäristö.

## Selkokielellä

Pääte on kuin keskustelu koneen kanssa. Kirjoitat komennon, kone vastaa tekstillä.
Graafinen käyttöliittymä tekee saman asian hiirellä, mutta pääte kertoo tarkemmin,
mitä tapahtui.

## Teknisemmin

Keskeiset käsitteet:

| Käsite | Merkitys |
| --- | --- |
| Komentotulkki | Ohjelma, joka lukee komennon (Bash, PowerShell) |
| Työkansio | Kansio, jossa komento suoritetaan |
| Polku | Tiedoston tai kansion sijainti |
| Paluukoodi | Komennon tulos numeroina |
| Ympäristömuuttuja | Asetus, joka vaikuttaa komentoihin |

Windowsissa PowerShell on nykyinen oletus. `cmd.exe` on vanhempi tulkki, jolla on
eri syntaksi. Komennot eivät ole vaihdettavissa keskenään.

Turvallisuus: älä liitä tuntemattomasta ohjeesta komentoa suoraan. Lue ensin, mitä
se tekee. Erityisesti `Remove-Item`, `rm`, `format` ja putket, jotka siirtävät
tiedostoja, ansaitsevat tarkistuksen.

## Käytännön esimerkki

```powershell
Get-Location
Get-ChildItem
```

Ensimmäinen kertoo nykyisen kansion. Toinen listaa sen sisällön. Nämä kaksi
komentoa riittävät usein siihen, että tietää, missä on ja mitä ympärillä on.

## Yleisimmät virhekäsitykset

- **"Pääte on vaarallinen."** Vaarallista on liittää komentoja ymmärtämättä niitä.
- **"Bash ja PowerShell ovat sama asia."** Syntaksi ja putkitus eroavat.
- **"Pääte on vain kehittäjille."** Sama komento voi olla nopein tapa tarkistaa
  tiedoston tila.

## Aiheeseen liittyvät käsitteet

Pääte liittyy käsittelyketjuun, paluukoodiin ja tiedostopäätteeseen.

## Lähteet

- Microsoftin PowerShell-ohje kuvaa komentotulkin ja komennot.
- GNU:n Bash-ohje kuvaa Bashin kielen ja putket.
