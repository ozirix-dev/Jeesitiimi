---
lang: fi
id: review
slug: katselmointi
title: "Tarkista muutos omassa haarassa"
goal: "Valmistele päivitys niin, että voit katselmoida sen ennen yhdistämistä."
status: published
---

## Erota kokeilu julkaistusta versiosta

Tarkista **git status -sb**. Lähtökohtana on ajan tasalla oleva main ilman keskeneräisiä muutoksia seuratuissa tiedostoissa. Seuraava komento luo uuden haaran.

```powershell
git switch -c trail-note
```

Lisää index.html-tiedostoon ennen sivun loppua kappale **Retki alkaa kello 10.** Käytä p-elementtiä. Tallenna, tarkista paikallisesti ja katso **git diff -- index.html**. Jos muutos on oikea, lähetä harjoitushaara.

```powershell
git add -- index.html
git commit -m "Add meeting time"
git push -u origin trail-note
```

Avaa GitHubissa **Compare & pull request**. Valitse kohteeksi main ja lähteeksi trail-note. Kirjoita mitä muuttui ja miten testasit. Luo muutosehdotus ja tarkista **Files changed**. [Esikatseluosoite](https://developers.cloudflare.com/pages/configuration/preview-deployments/) voi olla julkinen.

## Tarkista tulos

Uusi kappale näkyy vertailussa, mutta main-haaran sivulla on vielä vanha teksti.

<details><summary>Tarvitsetko vihjeen?</summary><p>Vertaa lähdehaaraa ja kohdehaaraa ennen yhdistämistä.</p></details>

<details><summary>Näytä ratkaisu</summary><p>Jos näet ylimääräisiä tiedostoja, älä yhdistä. Tarkista haaravalinnat. Korjaa pelkkä harjoitustiedosto uudella tallennuksella samassa haarassa.</p></details>
