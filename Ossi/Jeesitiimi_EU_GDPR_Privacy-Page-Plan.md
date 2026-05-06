# Jeesitiimi: EU/GDPR Privacy Page Plan

## Summary

Toteutetaan `/tietosuoja`-sivusta oikea EU/GDPR- ja evästelinjaa vastaava tietosuojasivu. Nykyinen sivu on hyvä pehmeä alku, mutta se ei vielä kerro riittävän täsmällisesti rekisterinpitäjää, käsittelyn perusteita, palveluntarjoajia, säilytysaikoja, rekisteröidyn oikeuksia eikä Cloudflare/Google Analytics -polkua.

Päätökset:
- Rekisterinpitäjä: `Jeesitiimi / Ossi Rikkola`
- Yhteys: `huolto@jeesitiimi.com`
- Säilytys: minimimalli
- Linkitys: `Tietosuoja` pidetään footerissa
- Google Analytics myöhemmin: `Basic consent`, eli GA4 ei lataudu ennen hyväksyntää
- Cloudflare mukana teknisenä palveluna; Cloudflare Web Analytics voidaan lisätä vaiheittain erillisen gate-tarkistuksen jälkeen

## Key Changes

- Päivitä nykyinen `PrivacyPage` oikeaksi tietosuojasivuksi, ei pelkäksi turvallisen yhteydenoton ohjeeksi.
- Pidä route `/tietosuoja` ja footer-linkki ennallaan; älä lisää päänavigaatioon.
- Päivitä SEO-kuvaus vastaamaan tietosuojaselostetta.
- Älä lisää vielä GA4-, cookie banner-, Cloudflare Analytics- tai muuta analytiikkakoodia tässä passissa.

Sivun rakenne:

1. **Tietosuoja Jeesitiimissä**
   - Kerro lyhyesti, että sivu koskee jeesitiimi.com-sivustoa, sähköpostiyhteydenottoja ja sovittuja tietokoneapu-/huoltotilanteita.

2. **Rekisterinpitäjä**
   - `Jeesitiimi / Ossi Rikkola`
   - Yhteys: `huolto@jeesitiimi.com`
   - Ei nimetä tietosuojavastaavaa, ellei sellainen oikeasti ole nimetty.

3. **Mitä tietoja voidaan käsitellä**
   - Sivuston tekniset tiedot: IP-osoite, selain-/laiteympäristö, pyydetty osoite, ajankohta, tekniset suojaus- ja lokitiedot Cloudflaren kautta.
   - Yhteydenotto: nimi tai sähköpostiosoite, viestin sisältö, ongelman kuvaus, vapaaehtoiset liitteet/kuvakaappaukset.
   - Huoltoapu: sovitut tehtävät, työn etenemisen muistiinpanot, laitteeseen liittyvät havainnot, etäapu vain sovitusti.
   - Laskutus, jos maksullinen työ toteutuu: laskutukseen ja kirjanpitoon tarvittavat tiedot.
   - Erityinen varoitus: salasanoja, BitLocker-avaimia, palautuskoodeja, henkilötunnuksia, maksukorttitietoja tai tarpeettomia yksityisiä tiedostoja ei pidä lähettää.

4. **Miksi tietoja käsitellään**
   - Yhteydenottoon vastaaminen ja tilanteen arviointi: sopimusta edeltävät toimet / sopimus.
   - Huoltotyön toteuttaminen: sopimus.
   - Sivuston toiminta ja suojaus: oikeutettu etu.
   - Laskutus ja kirjanpito: lakisääteinen velvoite.
   - Analytiikka myöhemmin: suostumus, kun kyse on Google Analyticsista tai muusta ei-välttämättömästä seurannasta.

5. **Cloudflare, Proton ja muut palveluntarjoajat**
   - Cloudflare toimii sivuston teknisenä julkaisu-, suojaus-, DNS- ja välimuistikerroksena; Cloudflare voi käsitellä teknisiä loki- ja liikennetietoja.
   - Proton Mail käsittelee sähköpostiviestit.
   - Google Analytics lisätään vain erillisen eväste-/suostumusratkaisun jälkeen.
   - Etäapuohjelmien tietoja käsitellään vain sovitun etäavun yhteydessä.
   - Palveluntarjoajat voivat sijaita EU/ETA-alueen ulkopuolella; tällöin käytetään palveluntarjoajien sopimus- ja siirtomekanismeja, kuten DPA/SCC/DPF, soveltuvin osin.

6. **Evästeet ja analytiikka**
   - Nykytila: sivusto ei aseta ei-välttämättömiä analytiikkaevästeitä ennen erillistä käyttöönottoa.
   - Välttämättömät tekniset evästeet tai vastaavat tiedot voivat tulla esimerkiksi Cloudflaren suojaus- tai liikenteenhallintatoiminnoista.
   - Cloudflare Web Analytics voidaan ottaa käyttöön erikseen, jos sen asetukset tarkistetaan ja se kuvataan sivulla.
   - GA4 otetaan käyttöön vain `Basic consent` -mallilla: Google-tagia ei ladata ennen käyttäjän hyväksyntää.
   - Jos GA4 lisätään, toteutetaan samalla selkeä evästebanneri, jossa käyttäjä voi hyväksyä tai hylätä analytiikan.

7. **Säilytysajat**
   - Yhteydenotot, jotka eivät johda työhön: enintään 12 kuukautta viimeisestä viestistä.
   - Huolto-/apucaseen liittyvät viestit ja muistiinpanot: enintään 12 kuukautta asian päättymisestä, ellei pidempi säilytys ole tarpeen reklamaation, sopimuksen tai lakisääteisen velvoitteen vuoksi.
   - Tarpeettomat liitteet ja kuvakaappaukset: poistetaan mahdollisimman pian arvioinnin jälkeen, lähtökohtaisesti 30 päivän sisällä, ellei niitä tarvita sovitun asian hoitamiseen.
   - Laskut ja kirjanpitoaineisto: lakisääteisesti, käytännössä tositteet yleensä 6 vuotta ja tilinpäätös-/kirjanpitoaineisto tarvittaessa pidempään.
   - Salasanoja ja palautusavaimia ei tarkoituksellisesti tallenneta.

8. **Rekisteröidyn oikeudet**
   - Oikeus saada tietoa, tarkastaa tiedot, pyytää oikaisua, poistoa, rajoitusta, vastustaa käsittelyä ja pyytää siirtoa tilanteen mukaan.
   - Oikeus peruuttaa suostumus, jos käsittely perustuu suostumukseen.
   - Oikeus tehdä valitus tietosuojavaltuutetulle.
   - Pyynnöt aloitetaan osoitteeseen `huolto@jeesitiimi.com`.

9. **Tietoturva ja käytännön rajat**
   - Jeesitiimi pyytää lähettämään vain ongelman arviointiin tarpeelliset tiedot.
   - Etäapu tehdään sovitusti ja asiakkaan ollessa mukana.
   - Asiakastietoja, salasanoja, recovery key -tietoja tai yksityisiä kuvakaappauksia ei kirjata GitHubiin, Lineariin tai ReportHubiin.

## Implementation Notes

- Muokkaa ensisijaisesti nykyistä `PrivacyPage`-sisältöä.
- Pidä `siteConfig.footerLinks`-linkki `Tietosuoja -> /tietosuoja`; tämä vastaa käyttäjän “Footeriin”-linjaa.
- Päivitä `/tietosuoja` SEO-teksti muotoon, joka kertoo tietosuojaselosteesta eikä vain turvallisesta yhteydenotosta.
- Lisää sivulle lähde-/päivitysmerkintä esimerkiksi: `Päivitetty 7.5.2026`.
- Jos käytetään Linear-työtä, käytä ensisijaisesti `JEE-3`; `JEE-13` jää myöhempään trust/privacy polish -passiin.
- Ei Cloudflare-tuotantokonfiguraation muutoksia tässä työssä.
- Ei Google Analytics -koodia tässä työssä.

## Test Plan

- `npm run build`
- Tarkista selaimessa:
  - `/tietosuoja`
  - footerin `Tietosuoja`-linkki
  - `/contact`, koska sivut linkittyvät toisiinsa
  - mobiilinäkymä noin 390 px
- Tarkista ettei sivulle ilmesty GA4-, Google Tag Manager- tai analytiikkaskriptejä ennen erillistä consent-toteutusta.
- Tarkista julkinen copy:
  - ei lupaa “täydellistä GDPR-yhteensopivuutta”
  - ei väitä, ettei Cloudflare käsittele teknisiä tietoja
  - ei väitä, että GA4 olisi käytössä ennen kuin se oikeasti lisätään
  - ei sisällä private evidenceä, mailbox-sisältöä, salasanoja tai tunnisteita

## Source Notes

Suunnitelma perustuu näihin virallisiin lähteisiin:
- EDPB SME GDPR transparency checklist: rekisterinpitäjä, tarkoitukset, oikeusperusteet, vastaanottajat, siirrot, säilytysajat ja rekisteröidyn oikeudet.
- Traficom cookie guidance: analytiikkaevästeet eivät yleensä ole välttämättömiä ja tarvitsevat suostumuksen, ellei poikkeusta voi perustella.
- Tietosuojavaltuutetun Verkkokauppa.com-päätöstiedote: säilytysaika pitää määritellä, sitä ei voi jättää käyttäjän poistopyynnön varaan.
- Cloudflare Privacy Policy, Customer DPA ja Cloudflare Cookies docs: Cloudflare voi käsitellä teknisiä liikenne-, loki- ja cookie-tietoja palvelun tuottamiseksi.
- Cloudflare Web Analytics docs: Web Analytics voidaan kuvata erikseen privacy-first analytiikkana, jos se otetaan käyttöön.
- Google GA4 EU data/privacy ja Consent Mode docs: GA4 ei tallenna IP-osoitteita Analyticsiin, mutta GA4/Google-tagit pitää kytkeä suostumusmalliin EU-käytössä; Jeesitiimin oletus on Basic Consent Mode.

## Assumptions

- Jeesitiimi toimii tässä vaiheessa ilman yhteyslomaketta, asiakastiliä, verkkokauppaa tai checkoutia.
- Virallinen julkinen yhteysosoite tietosuoja-asioihin on toistaiseksi `huolto@jeesitiimi.com`.
- `tietosuoja@jeesitiimi.com` voidaan lisätä myöhemmin, mutta sitä ei julkaista ennen kuin laatikko on oikeasti käytössä.
- Google Analytics ja Cloudflare Web Analytics lisätään vasta seuraavassa analytiikka-/cookie-consent-passissa.
- Tämä suunnitelma ei korvaa juristin arviota, mutta antaa sivustolle käytännöllisen GDPR/ePrivacy-lähtötason nykyiseen toimintamalliin.
