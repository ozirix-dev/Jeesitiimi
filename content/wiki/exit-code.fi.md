---
id: exit-code
lang: fi
title: Paluukoodi
summary: Paluukoodi on numero, jonka prosessi palauttaa päättyessään. Automaatio käyttää sitä päätökseen siitä, onnistuiko vaihe.
status: published
level: beginner
topics:
  - automation
synonyms:
  - exit code
  - paluuarvo
  - lopetuskoodi
related:
  - digest
  - health-check
sources:
  - title: POSIX – Shell Command Language, Exit Status
    url: https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html
  - title: Microsoft – about_Automatic_Variables, LASTEXITCODE
    url: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Paluukoodi on kokonaisluku, jonka prosessi palauttaa päättyessään. Sovitusti
nolla tarkoittaa onnistumista ja muu arvo jonkinlaista epäonnistumista.

## Selkokielellä

Paluukoodi on kuin kuitin loppurivi: "valmis" tai "keskeytyi syystä X".
Automaatio ei lue tulosteita vaan katsoo tätä numeroa. Siksi väärä paluukoodi
voi pilata koko ketjun.

## Teknisemmin

Käyttöjärjestelmä välittää paluukoodin kutsujalle. Komentotulkit tallentavat
viimeisimmän arvon erityiseen muuttujaan:

| Ympäristö | Muuttuja |
| --- | --- |
| Bash, sh | `$?` |
| PowerShell | `$LASTEXITCODE` |
| Windows-komentotulkki | `%ERRORLEVEL%` |

Yleisiä sopimuksia:

| Arvo | Merkitys |
| --- | --- |
| 0 | Onnistui |
| 1 | Yleinen virhe |
| 2 | Väärä käyttö tai puuttuva argumentti |
| 126 | Komentoa ei voi suorittaa |
| 127 | Komentoa ei löytynyt |
| 128 + n | Prosessi päättyi signaaliin n |

Nämä eivät ole universaaleja. Jokainen työkalu määrittelee omat arvonsa, ja ne
pitää tarkistaa työkalun dokumentaatiosta.

PowerShellissä on erityispiirre: pelkkä virheellinen komento ei aina aseta
`$LASTEXITCODE`-arvoa. Siksi skripteissä kannattaa tarkistaa tila erikseen.

## Käytännön esimerkki

```bash
if ! npm test; then
  echo "Testit epäonnistuivat, julkaisua ei jatketa"
  exit 1
fi
```

```powershell
npm test
if ($LASTEXITCODE -ne 0) {
  Write-Error "Testit epäonnistuivat, julkaisua ei jatketa"
  exit 1
}
```

Molemmissa tapauksissa epäonnistuminen pysäyttää ketjun sen sijaan, että virhe
ohitettaisiin hiljaisesti.

## Yleisimmät virhekäsitykset

- **"Virheellinen tuloste riittää havaitsemaan virheen."** Automaatio katsoo
  paluukoodia, ei tekstiä.
- **"Kaikki työkalut käyttävät samoja koodeja."** Osa käyttää omia arvojaan.
- **"Putki välittää viimeisen komennon koodin."** Oletuksena kyllä, mutta
  asetukset voivat muuttaa käytöksen.

## Aiheeseen liittyvät käsitteet

Paluukoodi liittyy tiivisteeseen ja terveystarkistukseen: molemmat tuottavat
tuloksen, jonka automaatio voi tulkita.

## Lähteet

- POSIX-määrittely kuvaa komentotulkin paluutilan.
- Microsoftin ohje kuvaa PowerShellin automaattiset muuttujat.
