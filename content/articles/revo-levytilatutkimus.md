---
title: "Revo Uninstaller – mitä levyllä todella tapahtuu?"
excerpt: "Kahden poistotoiminnon mitattu vertailu."
slug: revo-levytilatutkimus
publishedAt: "2026-12-31"
updatedAt: "2027-01-01"
status: published
author: Jeesitiimi
tags: [Windows 11, Revo, SSD]
---

## Tutkimus 31.12.2026

Revo Uninstaller 2.7.5, Windows 11, C:-asema (noin 296,905 GiB). Kaksi peräkkäistä koetta samalla koneella. PowerShell mittasi DriveInfo.TotalFreeSpace-arvoa noin kahden sekunnin välein ja tallensi CSV-lokin D:-asemalle. Yksiköt ovat GiB ja MiB, vaikka alkuperäisen lokin otsikoissa lukee Gt ja Mt.

| Mittari | Unrecoverable Delete | Evidence Remover |
| --- | --- | --- |
| Mittausjakso | 15.56.31–16.02.01 | 16.05.16–16.10.28 |
| Mittauspisteet | 165 | 156 |
| Alku, GiB | 53,032 | 52,588 |
| Minimi, GiB | 52,579 | 0,242 |
| Loppu, GiB | 52,592 | 55,714 |
| Nettomuutos, GiB | −0,440 | +3,126 |

<a class="win-picture" href="/images/revo/disk-space-fi.png"><img width="1500" height="990" loading="lazy" decoding="async" src="/images/revo/disk-space-fi.png" alt="Kaksi mitattua aikasarjaa samalla 0–60 GiB asteikolla. Unrecoverable Delete pysyy lähellä 53 GiB:tä; Evidence Remover laskee 0,242 GiB:iin ja palautuu lähtötasoa ylemmäs.">Avaa kuvaaja suurempana</a>

Molemmissa kuvaajissa on sama pystyakselin asteikko ja CSV-lokeista lasketut todelliset kuluneet ajat. Mittauspisteitä yhdistävät viivat eivät ole mittauksia pisteiden välillä.

## Mitä havaittiin?

Evidence Removerin aikana vapaa tila väheni 99,54 prosenttia lähtötilasta. Klo 16.10.00 vapaana oli 0,242 GiB, kaksi sekuntia myöhemmin 6,055 GiB ja klo 16.10.04 jo 55,717 GiB. Ohjelma ilmoitti valmistumisesta. Tämä tukee väliaikaista vapaan tilan varaamista. Nettolisäyksen syytä ei ole vahvistettu. Kyseessä ei ole poistettujen tiedostojen sisällön mittaus.

Unrecoverable Delete -kokeessa koko C:-asema oli valittu. Revo ilmoitti, ettei jäljellä olevia kohteita voitu poistaa. Vapaa tila ei käynyt lähellä nollaa. Aiempi oletus samankaltaisesta vapaan tilan täyttämisestä ei saanut tukea tässä kokeessa.

## Valmistajan tekninen vastaus 31.12.2026

**Varoitus: älä koskaan valitse koko C:-asemaa tai muuta aseman juurta Unrecoverable Delete -toiminnossa.** Valmistaja vahvisti, ettei työkalussa ole erillistä järjestelmätiedostojen suojausta eikä suojattujen järjestelmätietojen luetteloa. Jos koko C:-asema valitaan, työkalu yrittää hävittää pysyvästi kaikki olemassa olevat tiedostot ja kansiot, joiden poistamiseen sillä on oikeudet. Windows tai käyttäjän tiedot voivat vahingoittua tai tuhoutua. Käyttöoikeusrajoitukset estävät joidenkin tiedostojen poistamisen, mutta eivät takaa järjestelmän tai käyttäjätietojen säilymistä. Työkalu käsittelee olemassa olevia tiedostoja, ei vapaata levytilaa.

**Evidence Remover** luo valmistajan mukaan yhden valtavan väliaikaisen tiedoston, jonka tarkoitus on täyttää vapaa levytila. Kun tiedosto poistetaan, sen varaama tila vapautuu jälleen. Järjestelmäasemalla Windows saattaa levytilan loppuessa poistaa tarpeettomia lokeja, vanhoja palautuspisteitä tai muuta tietoa. Työkalu on suunniteltu mekaanisille kiintolevyille eikä sitä ole optimoitu SSD-levyille. **Valmistaja suosittelee, ettei Evidence Removeria käytetä SSD-levyillä.** SSD-levyn sisäisen toiminnan vuoksi vapaan tilan pyyhintä on epäluotettavampaa kuin mekaanisella kiintolevyllä, ja ylimääräinen kirjoittaminen kuluttaa SSD-levyä tarpeettomasti tähän tarkoitukseen. Kumpikaan työkalu ei ole nopeutus- tai tavallinen siivoustoiminto.

Valmistaja arvioi, että Windowsin automaattinen tilanvapautus suuren tiedoston kasvaessa saattaa selittää 3,126 GiB:n nettolisäyksen. Emme tarkistaneet, poistettiinko lokeja tai palautuspisteitä; selitystä ei ole kokeellisesti vahvistettu. Aiempi oletus Unrecoverable Delete -toiminnon vapaan tilan pyyhinnästä korjataan valmistajan vastauksen perusteella.

Lähde: Revo Uninstaller Support Team (VS Revo Group Ltd), sähköpostivastaus Jeesitiimille 31.12.2026 klo 17.35 GMT+2. Valmistaja suhtautuu lainaamiseen myönteisesti ja muistuttaa, että nämä ovat lisäominaisuuksia eikä se pidä itseään tietojen turvallisen hävittämisen auktoriteettina.

## Rajoitukset ja turvallisuus

Yksi koe kummallakin toiminnolla, ei kontrolliajoa eikä tiedostojen eheystarkistusta. Pieni nettomuutos ei tarkoita turvallisuutta: samanaikainen tilan varaaminen ja vapauttaminen voivat kumota toisensa mittarissa. Levytilan muutos ei mittaa fyysistä kirjoitusnopeutta tai todista tietojen palauttamattomuutta. Muiden prosessien vaikutusta ei eroteltu. Älä toista järjestelmäaseman poistokoetta. SSD:n vapaan tilan ylikirjoittaminen ei ole tavallinen ylläpitotoimi.

## Alkuperäiset lokit ja vain mittaava työkalu

Alkuperäiset CSV-tiedostot sisältävät paikalliset aikaleimat ja levyn numeeriset tilatiedot, eivät tiedostonimiä, käyttäjätunnuksia tai laitetunnisteita. Alkuperäiset tavut ja suomenkieliset sarakeotsikot on säilytetty. Kenttäerotin on puolipiste ja desimaalierotin piste.

- [Unrecoverable Delete: alkuperäinen CSV (165 mittauspistettä)](/assets/revo/Revo-DiskMonitor-2026-12-31_15-56-31.csv)
- [Evidence Remover: alkuperäinen CSV (156 mittauspistettä)](/assets/revo/Revo-DiskMonitor-2026-12-31_16-05-16.csv)
- [SHA-256-tarkistussummat](/assets/revo/SHA256SUMS.txt)

Seuraava uusi PowerShell 7 -skripti on parannettu mittaustyökalu, ei kokeen alkuperäinen skripti. Se lukee levytilan ja kirjoittaa yksilöllisesti nimetyn CSV-lokin; se ei käynnistä Revoa, poista tiedostoja tai täytä levytilaa. Järjestelmänvalvojan oikeuksia ei tarvita. Suosi lokin tallentamista toiselle asemalle.

<a href="/assets/revo/Measure-DiskSpace.ps1" download="Measure-DiskSpace.ps1">Lataa Measure-DiskSpace.ps1</a>

Lue skripti ennen suorittamista. Tallenna se tunnettuun kansioon, avaa siinä PowerShell 7 ja tee lyhyt mittaus normaalin käytön aikana:

```powershell
pwsh -NoProfile -File .\Measure-DiskSpace.ps1 -Drive C: -IntervalSeconds 2 -DurationSeconds 30
```

CSV tallennetaan väliaikaisten tiedostojen kansioon. Voit valita myös olemassa olevan kansion toiselta paikalliselta kiinteältä asemalta, esimerkiksi `-OutputDirectory D:\Temp`. Keskeytä tarvittaessa Ctrl+C:llä; jokainen mittauspiste tallennetaan heti. Älä muuta suorituskäytäntöä kiertääksesi suojausrajoituksia. Skripti ei testaa tietojen palautettavuutta, eikä poistokoetta pidä toistaa.

[Palaa käyttöoppaaseen](/articles/revo-uninstaller).
