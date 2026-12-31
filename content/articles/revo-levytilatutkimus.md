---
title: "Revo Uninstaller – mitä levyllä todella tapahtuu?"
excerpt: "Kahden poistotoiminnon mitattu vertailu."
slug: revo-levytilatutkimus
publishedAt: "2026-12-31"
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

## Mitä havaittiin?

Evidence Removerin aikana vapaa tila väheni 99,54 prosenttia lähtötilasta. Klo 16.10.00 vapaana oli 0,242 GiB, kaksi sekuntia myöhemmin 6,055 GiB ja klo 16.10.04 jo 55,717 GiB. Ohjelma ilmoitti valmistumisesta. Tämä tukee väliaikaista vapaan tilan varaamista. Nettolisäyksen syytä ei ole vahvistettu.

Unrecoverable Delete -kokeessa koko C:-asema oli valittu. Revo ilmoitti, ettei jäljellä olevia kohteita voitu poistaa. Vapaa tila ei käynyt lähellä nollaa. Aiempi oletus samankaltaisesta vapaan tilan täyttämisestä ei saanut tukea tässä kokeessa.

## Valmistajan tekninen vastaus 31.12.2026

**Varoitus: älä koskaan valitse koko C:-asemaa tai muuta aseman juurta Unrecoverable Delete -toiminnossa.** Valmistaja vahvisti, ettei työkalussa ole erillistä järjestelmätiedostojen suojausta eikä tärkeiden järjestelmätietojen whitelist-listaa. Koko C:-aseman valitseminen käynnistää turvalliseen poistamiseen tarkoitetun operaation kaikelle sisällölle, jonka käyttöoikeudet sallivat. Käyttöoikeusrajoitukset estävät joidenkin tiedostojen poistamisen, mutta eivät takaa järjestelmän tai käyttäjätietojen säilymistä. Työkalu käsittelee olemassa olevia tiedostoja, ei vapaata levytilaa.

**Evidence Remover** luo valmistajan mukaan yhden valtavan tiedoston, jonka tarkoitus on täyttää vapaa levytila. Järjestelmäasemalla Windows saattaa levytilan loppuessa poistaa tarpeettomia lokeja, vanhoja palautuspisteitä tai muuta tietoa. Työkalu on suunniteltu mekaanisille kiintolevyille eikä sitä ole optimoitu SSD-levyille. **Valmistaja suosittelee, ettei Evidence Removeria käytetä SSD-levyillä.** Kumpikaan työkalu ei ole nopeutus- tai tavallinen siivoustoiminto.

Valmistaja arvioi, että Windowsin automaattinen tilanvapautus suuren tiedoston kasvaessa saattaa selittää 3,126 GiB:n nettolisäyksen. Emme tarkistaneet, poistettiinko lokeja tai palautuspisteitä; selitystä ei ole kokeellisesti vahvistettu. Aiempi oletus Unrecoverable Delete -toiminnon vapaan tilan pyyhinnästä korjataan valmistajan vastauksen perusteella.

Lähde: Ventsislav Dimitrov, Revo Uninstaller Support Team (VS Revo Group Ltd), sähköpostivastaus Jeesitiimille 31.12.2026 klo 17.35 GMT+2. Valmistaja suhtautuu lainaamiseen myönteisesti ja muistuttaa, että nämä ovat lisäominaisuuksia eikä se pidä itseään tietojen turvallisen hävittämisen auktoriteettina.

## Rajoitukset ja turvallisuus

Yksi koe kummallakin toiminnolla, ei kontrolliajoa eikä tiedostojen eheystarkistusta. Levytilan muutos ei mittaa fyysistä kirjoitusnopeutta tai todista tietojen palauttamattomuutta. Muiden prosessien vaikutusta ei eroteltu. Älä toista järjestelmäaseman poistokoetta. SSD:n vapaan tilan ylikirjoittaminen ei ole tavallinen ylläpitotoimi.

[Palaa käyttöoppaaseen](/articles/revo-uninstaller).
