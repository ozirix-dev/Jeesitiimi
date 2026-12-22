---
lang: fi
id: release-gate
slug: julkaisupaatos
title: "Sido julkaisu tarkistettuun versioon"
goal: "Tunnista vanhentunut testitulos, vaikka kaikki näkyvät testit ovat vihreitä."
status: published
check:
  prompt: "Saako r18-paketin nimetä uudelleen r19:ksi?"
  answer: 2
  options:
    - ["Kyllä, jos tiedostokoko täsmää","Koko ei todista sisältöä."]
    - ["Kyllä, jos nimi on vapaa","Nimen saatavuus ei sido pakettia testiin."]
    - ["Ei, lähde ei muutu nimeämällä","Paketin sisältö ja alkuperä on todennettava."]
---

## Harjoitus

Lue kuvitteelliset ajotiedot. Julkaisu saa edetä vain, kun lähde, testattu versio ja paketti liittyvät samaan muutokseen, esikoe onnistuu ja omistaja hyväksyy ehdokkaan.

Merkitse jokainen puuttuva ehto. Entä jos ehdokas vaihtuu vielä hyväksynnän jälkeen?

```text
candidate r19
tests     r19 PASS
package   r18 build-702
preview   build-702 PASS
approval  pending
```

## Tarkista tulos

Älä päättele oikeaa versiota tiedostonimestä latest. Vaadi yksilöity lähdetunniste ja siihen liittyvä pakettitunniste. Pidä lupa erillään testituloksesta.

<details><summary>Vertaa malliratkaisuun</summary><p>r19 on testattu, mutta paketti syntyi r18:sta. Tarvitaan r19-paketti, sen esikoe ja lupa juuri sille. Uusi ehdokas vaatii uuden vertailun.</p></details>
