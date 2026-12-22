---
lang: fi
id: inventory-exit
slug: paluukoodi
title: "Tee tuloksesta käyttökelpoinen automaatiossa"
goal: "Pysäytä seuraava työvaihe sekä eron että lukuvirheen jälkeen."
status: published
check:
  prompt: "Mikä on vaarana, jos eroraportin jälkeen tulostetaan MATCH ja poistutaan koodilla 0?"
  answer: 1
  options:
    - ["Tiedostot poistuvat.","Tarkistin vain lukee kansioita."]
    - ["Automaatio voi hyväksyä väärän paketin.","Seuraava komento voi perustua yksin paluukoodiin."]
    - ["Paluukoodi muuttuu itsestään ykköseksi.","Tulostettu teksti ei aseta sovittua tilaa."]
---

## Harjoitus

Korjaa TODO 4. Kun diff sisältää rivejä, tulosta ne ja poistu koodilla 1 ennen MATCH-riviä. Säilytä koodi 2 virheille ja 0 vastaaville kansioille.

Aja kolme alla olevaa koetta. Tallenna koodi heti jokaisen komennon jälkeen. Selitä, mitä seuraavan automaatiovaiheen tulee tehdä jokaisessa tilanteessa.

```powershell
foreach ($target in 'baseline','candidate','missing') {
  pwsh -NoProfile -File ./audit.ps1 -Baseline baseline -Candidate $target
  $code = $LASTEXITCODE
  "$target -> $code"
}
```

## Tarkista tulos

Ensimmäinen palauttaa MATCH ja 0, toinen kolme eroa ja 1, viimeinen virheen ja 2. Vain ensimmäinen saa jatkaa. Kokeile lisäksi tyhjää vertailukansiota.

<details><summary>Vertaa malliratkaisuun</summary><p>Tyhjä vertailuversio on tässä työssä puuttuva lähtöaineisto. Eroja tutkitaan korjaamalla pakettia. Koodilla 2 selvitetään ensin lukeminen tai syöte.</p></details>
