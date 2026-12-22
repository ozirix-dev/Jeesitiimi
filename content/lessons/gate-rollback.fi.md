---
lang: fi
id: gate-rollback
slug: palautus
title: "Erota epäonnistuminen puuttuvasta tiedosta"
goal: "Teet eri päätökset vahvistetun vian ja puuttuvan mittauksen perusteella."
status: published
check:
  prompt: "Havainto puuttuu. Mikä päätös sopii tähän sopimukseen?"
  answer: 1
  options:
    - ["KEEP r7","Uuden version toimivuutta ei ole vahvistettu."]
    - ["HOLD","Tarvitaan lisätietoa ennen jatkoa."]
    - ["ROLLBACK r6","Sopimus edellyttää tähän vahvistettua virhettä."]
---

## Harjoitus

Korvaa viimeinen TODO. Vaadi ennen kokeilua kelvollinen live-tunnus, joka eroaa ehdokkaasta. Muuten palauta `BLOCK fallback`. Simuloi sitten uusi havainto. Arvo failed palauttaa sanan ROLLBACK ja edellisen tunnuksen välilyönnillä erotettuina. Arvo healthy säilyttää uuden version. Muussa tapauksessa palauta HOLD ja pyydä lisähavainto.

Kirjaa, mitä tarkistaisit ennen oikean palautuksen hyväksymistä.

```powershell
node pipeline.mjs
```

## Tarkista tulos

Kaikkien 12 testin pitää läpäistä. Selitä erikseen unknown ja red. Simulaatiossa palautus on suositus.

<details><summary>Vertaa malliratkaisuun</summary><p>Tuntematon tila pysäyttää etenemisen. Vahvistettu virhe ehdottaa paluuta versioon r6. Tarkista ennen oikeaa palautusta esimerkiksi vanhan version yhteensopivuus muuttuneen tietokannan kanssa.</p></details>

[Lue lisää · nodejs.org](https://nodejs.org/api/test.html)
