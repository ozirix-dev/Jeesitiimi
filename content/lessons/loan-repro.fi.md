---
lang: fi
id: loan-repro
slug: lainauskoe
title: "Jäljitä puutteellinen laina"
goal: "Erota selaimen lähettämä väärä tietotyyppi palvelimen osittaisesta kirjoituksesta."
status: published
check:
  prompt: "Mistä näet, saapuiko palvelimelle tekstiä vai lukuja?"
  answer: 2
  options:
    - ["Kentässä näkyvästä numerosta.","Molemmat muodot voivat näyttää kentässä samalta."]
    - ["Tietokantataulun nimestä.","Taulu ei kuvaa lähetetyn viestin tyyppiä."]
    - ["Lähtevän pyynnön JSON-sisällöstä.","Numeroa ympäröivät lainausmerkit erottavat tyypit."]
---

## Harjoitus

Retkikeskus lainaa telttoja ja lamppuja samassa paketissa. Alussa on kolme telttaa, yksi lamppu eikä yhtään lainaa. Ryhmä pyytää kahta kumpaakin. Jos yksikin tuote puuttuu, mitään ei luovuteta.

Lataa **loans.py** tyhjään kansioon muiden Git-projektien ulkopuolelle. Lue lähde ja käytä valmiiksi määritettyä harjoitusidentiteettiä. Aja komennot yksi kerrallaan. Ensimmäisen testin Input contract -virhe on tarkoituksellinen. Viimeinen komento tulostaa paikallisen osoitteen.

Avaa osoite Bravessa. Valitse kehittäjätyökaluista Network ja suodata api. Lähetä pyyntö 2 ja 2. Vertaa pyynnön JSON-arvoja verify-funktion käyttämiin arvoihin.

```powershell
git init -b main
git add loans.py
git commit -m "Capture an incomplete gear loan"
python loans.py --test
python loans.py
```

## Tarkista tulos

Kirjaa sekä HTTP-koodi että varastosaldo. Miksi selain ei vielä pääse kokeilemaan lampun loppumista? Pysäytä palvelu Ctrl+C:llä. Muistikanta nollautuu, kun palvelu suljetaan. Käytä uuden ajon osoitetta.

<details><summary>Vertaa malliratkaisuun</summary><p>Lomake lähettää luvut merkkijonoina. Palvelin palauttaa 400 ennen varastotarkistusta. Oikeilla numeroilla sama pyyntö on muodoltaan kelvollinen mutta varasto ei riitä. Tätä vikaa tutkitaan seuraavaksi.</p></details>

[Lue lisää · docs.python.org](https://docs.python.org/3/library/http.server.html)
