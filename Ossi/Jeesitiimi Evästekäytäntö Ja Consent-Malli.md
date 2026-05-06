# Jeesitiimi Evästekäytäntö Ja Consent-Malli

## Summary

Jeesitiimin paras malli on kevyt oma consent-kerros, ei raskas CMP vielä. Nykytila ei vaadi evästebanneria, koska sivulla ei ole ei-välttämätöntä analytiikkaa. Silti rakennetaan malli niin, että Cloudflare Web Analytics, GA4 ja myöhemmät työkalut voidaan lisätä ilman uutta remonttia.

Peruslinja: välttämättömät tekniset toiminnot ovat aina päällä, analytiikka on oletuksena pois, ja GA4/Cloudflare Web Analytics latautuvat vasta hyväksynnän jälkeen.

## Key Changes

- Lisää repo-tasolle consent foundation, esimerkiksi `src/features/consent`.
- Tallenna valinta first-party storageen avaimella `jeesitiimi_cookie_consent_v1`.
- Consent-malli:
  - `necessary: true`
  - `analytics: boolean`
  - `marketing: false` varattuna tulevaisuutta varten, mutta ei näkyviin ennen markkinointi-/mainospikseleitä
  - `version`
  - `updatedAt`
  - `expiresAt`, oletus 12 kuukautta
- Banneri näytetään vasta, kun käytössä on ei-välttämätön analytiikkatyökalu tai analytiikka-feature flag on päällä.
- Bannerissa pitää olla samalla tasolla:
  - `Hyväksy analytiikka`
  - `Hylkää`
  - `Asetukset`
- Footer-linkki:
  - lisää `Evästeasetukset`
  - avaa saman asetuspaneelin uudelleen
  - pidä `Tietosuoja` footerissa
- Asetuspaneeli:
  - `Välttämättömät`: aina päällä, ei poistettavissa
  - `Analytiikka`: oletuksena pois
  - kerro palvelut: Cloudflare Web Analytics ja/tai Google Analytics 4 vain silloin kun ne oikeasti ovat käytössä
- Älä käytä “jatkamalla hyväksyt” -mallia, valmiiksi päällä olevia kytkimiä tai pelkkää ilmoitusbanneria.

## Analytics Ja Cloudflare

- GA4 toteutetaan `Basic consent` -mallilla: Google-tagia ei ladata ennen hyväksyntää.
- Cloudflare Web Analytics käsitellään analytiikkana ja ladataan vasta hyväksynnän jälkeen, vaikka se on privacy-first.
- Cloudflare edge-/suojaus-/DNS-/välimuistilokit pidetään tietosuojaselosteen teknisenä välttämättömänä kerroksena; niitä ei voi rinnastaa käyttäjän selainpuolen analytiikkabanneriin.
- Konfiguraatio env-muuttujilla:
  - `VITE_GA4_MEASUREMENT_ID`
  - `VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN`
- Jos tunniste puuttuu, hyväksyntä voidaan tallentaa, mutta skriptiä ei ladata.
- Jos myöhemmin tulee Meta Pixel, Google Ads, WooCommerce, CRM tai remarketing, avataan uusi päätösgate: silloin harkitaan oikeaa CMP:tä ja erillistä `Markkinointi`-kategoriaa.

## Privacy Copy

- Päivitä `/tietosuoja` vastaamaan toteutunutta tilaa:
  - nykytila: ei ei-välttämättömiä analytiikkaevästeitä
  - käyttöönoton jälkeen: listaa Cloudflare Web Analytics / GA4, tarkoitus, suostumusperuste, säilytys tai palvelun oma retention-linkki
- Lisää lyhyt evästeosio:
  - mitä välttämättömät tekniset tiedot tarkoittavat
  - mitä analytiikka mittaa
  - miten suostumuksen voi muuttaa footerin `Evästeasetukset`-linkistä
- Älä lupaa “täydellistä GDPR-yhteensopivuutta”; kuvaa käytännöt täsmällisesti.

## Test Plan

- `npm run build`
- Jos privacy/copy muuttuu: `pwsh -File scripts\lint-markdown.ps1`
- Browser-smoke:
  - uusi kävijä ilman analytiikkaa: ei banneria, ei GA/GTM/Cloudflare beacon -skriptiä
  - analytiikka päällä ilman valintaa: banneri näkyy, analytiikka ei lataudu
  - `Hylkää`: banneri poistuu, reload ei lataa analytiikkaa
  - `Hyväksy analytiikka`: vain odotetut analytiikkaskriptit latautuvat
  - `Evästeasetukset`: valinnan voi muuttaa ja muutos vaikuttaa oikeasti
  - mobiili 390 px: painikkeet mahtuvat, ei vaakascrollia
- Tarkista lähdekoodista ja Network-välilehdeltä ennen hyväksyntää:
  - ei `googletagmanager`
  - ei `google-analytics`
  - ei `gtag(`
  - ei `static.cloudflareinsights.com/beacon.min.js`

## Linear / GitHub

- Käytä ensisijaisesti `JEE-12: Analytics and search console decision gate`.
- Jos tarvitaan erillinen toteutusissue, tee:
  - `JEE: Cookie consent foundation for analytics rollout`
- Branch-suositus:
  - `jee-cookie-consent-foundation`
- Commit vasta toteutusvaiheessa, esimerkiksi:
  - `JEE-12: Add cookie consent foundation`
- Ei Cloudflare-tuotantokonfiguraatiomuutoksia samassa passissa.

## Source Notes

Suunnitelma perustuu virallisiin lähteisiin:
- [Traficom evästeohjeistus](https://www.traficom.fi/files/media/regulation/Ev%C3%A4steohjeistus_palveluntarjoajille.pdf)
- [Google Consent Mode](https://support.google.com/analytics/answer/10000067)
- [GA4 consent types](https://support.google.com/analytics/answer/12334711)
- [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/about/)
- [Cloudflare cookies](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/)
- [Cloudflare Web Analytics FAQ](https://developers.cloudflare.com/web-analytics/faq/)

## Assumptions

- Jeesitiimillä ei ole vielä mainospikseleitä, kirjautumista, checkoutia, asiakastiliä tai WooCommercea.
- Ensimmäinen analytiikkataso on vain sivuston käytön ymmärtämistä varten.
- `Basic consent` on GA4:n oletuslinja.
- Oma kevyt consent-ratkaisu riittää nyt; CMP arvioidaan uudelleen, jos vendorimäärä tai markkinointikäyttö kasvaa.
