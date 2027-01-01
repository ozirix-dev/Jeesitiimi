---
id: status-message
lang: fi
title: Tilaviesti
summary: Tilaviesti kertoo käyttäjälle, mitä juuri tapahtui, ilman että kohdistus siirtyy pois siitä mihin käyttäjä oli keskittynyt.
status: published
level: intermediate
topics:
  - programming
synonyms:
  - status message
  - tilailmoitus
  - live region
related:
  - focus
  - label
sources:
  - title: W3C WAI-ARIA – aria-live
    url: https://www.w3.org/TR/wai-aria-1.2/#aria-live
  - title: W3C – Understanding SC 4.1.3 Status Messages
    url: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
reviewedAt: 2027-01-01
---

## Lyhyt määritelmä

Tilaviesti on ilmoitus, joka kertoo muutoksesta, kuten hakutulosten määrästä tai
tallennuksen onnistumisesta. Sen pitää välittyä myös ruudunlukijalle ilman, että
kohdistus siirtyy.

## Selkokielellä

Tilaviesti on kuin hissin kerrosilmaisin. Se kertoo, missä mennään, mutta sinun ei
tarvitse siirtyä mihinkään. Näkevä käyttäjä näkee tekstin, ruudunlukija lukee sen
sopivalla hetkellä.

## Teknisemmin

Keskeiset käsitteet:

| Käsite | Merkitys |
| --- | --- |
| `role="status"` | Kohtelias ilmoitus, ei keskeytä lukemista |
| `role="alert"` | Kiireellinen ilmoitus, keskeyttää |
| `aria-live="polite"` | Sama kuin status, ilman roolia |
| `aria-atomic="true"` | Koko alue luetaan uudelleen |

Tilaviestin pitää olla olemassa sivulla jo ennen muutosta. Jos alue lisätään
vasta muutoksen yhteydessä, osa ruudunlukijoista ei lue sitä.

Tilaviesti ei korvaa kohdistuksen siirtoa silloin, kun käyttäjän pitää toimia.
Esimerkiksi virheellisen lomakekentän kohdalla kohdistus viedään kenttään ja
virhe kuvataan kentän yhteydessä.

## Käytännön esimerkki

```html
<p role="status" id="count"></p>
<script>
  document.getElementById("count").textContent = "12 osumaa";
</script>
```

Kun teksti vaihtuu, ruudunlukija lukee sen ilman, että sivuun tarvitsee siirtyä.

## Yleisimmät virhekäsitykset

- **"Tilaviesti riittää kaikkiin ilmoituksiin."** Kiireellinen virhe voi vaatia
  `alert`-roolin ja kohdistuksen siirron.
- **"Näkyvä teksti luetaan aina automaattisesti."** Ei lueta, ellei alue ole
  elävä tai kohdistus siirry siihen.
- **"Tilaviesti voi olla tyhjä."** Tyhjä alue ei ilmoita mitään.

## Aiheeseen liittyvät käsitteet

Tilaviesti liittyy kohdistukseen ja nimilappuun.

## Lähteet

- WAI-ARIA määrittelee elävät alueet ja niiden kohteliaisuustasot.
- WCAG 2.2:n ohje kuvaa tilaviestien vaatimuksen.
