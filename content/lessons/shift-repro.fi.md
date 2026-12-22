---
lang: fi
id: shift-repro
slug: kaksi-valilehtea
title: "Toista kadonnut vuoromuutos"
goal: "Todista kahdella selainikkunalla, miksi toinen tallennus voi hävittää ensimmäisen."
status: published
check:
  prompt: "Miksi molemmat välilehdet avataan ennen ensimmäistä kirjoitusta?"
  answer: 1
  options:
    - ["Jotta palvelimelle syntyy kaksi tietokantaa.","Välilehdet jakavat saman palvelun tilan."]
    - ["Jotta molemmat lukevat saman version.","Toisen käyttäjän näkymä vanhenee A:n kirjoittaessa."]
    - ["Jotta selain poistaa historiansa.","Historia ei määritä luettua versiota."]
---

## Harjoitus

Retkikeskuksen kaksi koordinaattoria jakavat aamuvuoron. Molemmat avaavat saman vapaan vuoron. A määrää sinisen ryhmän, B yrittää hetkeä myöhemmin määrätä vihreän. Uusi valinta edellyttää, että B näkee ensin A:n päätöksen.

Lataa **shifts.py** tyhjään kansioon muiden Git-projektien ulkopuolelle. Lue tiedosto. Käytä valmiiksi määritettyä harjoitusidentiteettiä. Aja komennot yksi kerrallaan. Testin Input contract -virhe kuuluu lähtötilanteeseen. Viimeinen komento käynnistää paikallisen harjoituspalvelun.

Avaa tulostunut osoite kahdessa Braven välilehdessä ennen kumpaakaan tallennusta. Avaa kehittäjätyökalujen Network-näkymä ja suodata api. Tallenna A:ssa sininen ja sitten B:ssä vihreä. Älä päivitä välissä.

```powershell
git init -b main
git add shifts.py
git commit -m "Reproduce stale shift update"
python shifts.py --test
python shifts.py
```

## Tarkista tulos

Kirjaa kummankin POST-pyynnön versionumero, HTTP-koodi ja vastauksen state. Päivitä A. Mitä ensimmäiselle valinnalle tapahtui? Pysäytä palvelu päätteessä Ctrl+C:llä. Muistikanta nollautuu. Avaa uuden ajon osoite aina uudestaan.

<details><summary>Vertaa malliratkaisuun</summary><p>Molemmat lähettävät version 0. Lähtöversio hyväksyy molemmat, joten vihreä korvaa sinisen. B:n kuuluisi saada tieto ristiriidasta. Sovellus on paikallinen harjoitus, jossa ei ole käyttäjätunnistusta.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/http.server.html)
