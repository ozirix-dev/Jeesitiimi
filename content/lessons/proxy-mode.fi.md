---
lang: fi
id: proxy-mode
slug: valitys
title: "Erota Cloudflaren välitys nimipalvelusta"
goal: "Tunnista miksi DNS-vastaus voi näyttää eri osoitteen kuin taustapalvelu."
status: published
check:
  prompt: "Todistaako DNS-vastaus sisällön oikeaksi?"
  answer: 2
  options:
    - ["Kyllä, jos IP näyttää tutulta","Osoitteessa voi toimia useita sivustoja."]
    - ["Kyllä, jos TTL on lyhyt","TTL kuvaa välimuistin käyttöä."]
    - ["Ei, tarvitaan sovellustason havainto","Nimikysely ei hae sivua."]
---

## Harjoitus

Vertaa kahta Cloudflaren toimintatapaa. **DNS only** antaa nimipalvelun vastauksen ilman kyseisen tietueen HTTP-välitystä. **Proxied** ohjaa tuetun verkkoliikenteen Cloudflaren kautta.

Merkitse piirrokseen, missä välityspalvelu on kummassakin tapauksessa. Harjoitusloki kuvaa DNS only -tilaa. Älä vaihda asetusta.

## Tarkista tulos

Mitä voit päätellä, jos välitetyn nimen kysely palauttaa Cloudflaren osoitteita? Kirjaa lisäksi mikä testi tarvitaan varsinaisen sivun toiminnan osoittamiseen.

<details><summary>Vertaa malliratkaisuun</summary><p>Välitetylle nimelle Cloudflaren osoite on odotettu. Pelkkä IP-vertailu ei osoita vikaa. Tarkista oikealla nimellä saatu HTTPS-vastaus ja sivun sisältö.</p></details>

[Lue lisää · developers.cloudflare.com](https://developers.cloudflare.com/dns/proxy-status/)
