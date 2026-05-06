# Launch Checklist

Tama checklist ohjaa Jeesitiimin julkaisukelpoisuuden tarkistusta.

## Build And Content

- `npm run build` menee lapi.
- `pwsh -File scripts\lint-markdown.ps1` menee lapi.
- `npm audit` on ajettu ja tulos kirjattu.
- `public\sitemap.xml` sisaltaa etusivun, oppaat, public-sivut ja julkaistut
  artikkelit.
- `public\robots.txt` osoittaa oikeaan sitemap-osoitteeseen.
- `npm run build` ajaa staattisen route metadata -prerenderin ja tuottaa
  tunnetuille public-reiteille omat `dist\<route>\index.html`- ja
  `dist\<route>.html`-tiedostot.
- Tuotannossa suorat deep-linkit palauttavat app shellin, esimerkiksi
  `/articles/miksi-tietokonehuolto-alkaa-perustarkistuksesta`, `/contact` ja
  `/tietosuoja`.
- Tuotannon raaka HTML sisaltaa reittikohtaisen `<title>`, descriptionin,
  canonical-linkin ja OG/Twitter-metat ainakin etusivulle, yhteyssivulle,
  tietosuojasivulle ja yhteen artikkeliin.

## Deployment

- Tuotantodeploy kulkee Cloudflare Pages -projektin `jeesitiimi-git` kautta.
- Projekti on Git-linked: `main`-push GitHub-repoon `ozirix-dev/Jeesitiimi`
  kaynnistaa Cloudflare Pages -tuotantodeployn.
- Repossa ei tarvita erillista GitHub Actions -workflowa taman vuoksi.
- Domains:
  - `jeesitiimi.com`
  - `www.jeesitiimi.com`
  - `jeesitiimi-git.pages.dev`
- Deploy-tilan voi tarkistaa paikallisesti:

```powershell
npx wrangler pages deployment list --project-name=jeesitiimi-git
```

- Production readback tarkistetaan seka deployment-URLilta etta custom
  domaineilta, jos reitti- tai metadata-muutos on launch-kriittinen.

## Public Copy

Tarkista ettei public source -pinnoissa ole sisaisia sanoja:

- `placeholder`
- `baseline`
- `julkaisurunko`
- `sisältösynkki`
- `torimyynti`
- `L0`
- `V2`
- `V3`
- `Acronis`
- `Ventoy`

Hyvaksytty poikkeus: build- tai lockfile-rivien satunnaiset merkkijonot eivat
ole public copya.

## Browser Smoke

Tarkista desktop ja mobiili:

- etusivu
- oppaat
- yksi artikkeli
- haku
- apupolku
- tietosuoja
- yhteys
- 404

Tarkista erityisesti:

- teksti ei mene paallekkain
- mobiilivalikko avautuu ja sulkeutuu
- nav-linkit toimivat
- yhteysosoite on oikein
- audio-napit nakyvat artikkelissa, vaikka selain ei loytaisi suomenkielista
  puheaani
- artikkeliaudio kayttaa suomenkielista aanta, kun sellainen on saatavilla;
  Windowsissa Microsoft Heidi on ensisijainen valinta, mutta muu `fi-FI` tai
  `fi-*` -aani kelpaa fallbackiksi
- jos suomenkielista aanta ei loydy, audio-copy kertoo lukijalle selkeasti:
  asenna Windowsiin suomen puheaani, kaynnista selain uudelleen, kayta
  selaimen oletus-/englanninkielista fallbackia tai lue ohje normaalisti
- jos myohempi Cloudflare-audio otetaan kayttoon, tuotannossa tarkistetaan
  etta valmis artikkeliaudio toimii, selain-TTS jaa fallbackiksi ja TTS:lle
  lahtee vain julkisen artikkelin teksti

## Privacy And Service Boundary

- Sivustolla ei ole yhteyslomaketta ennen erillista privacy/retention-paatosta.
- Asiakastietoja, mailbox-sisaltoa, screenshotteja, otsakkeita tai private
  evidencea ei tallenneta GitHubiin, Lineariin tai ReportHubiin.
- Yhteyssivu ohjaa kertomaan oireen, aloitusajan, Windowsin kaynnistymisen,
  varmuuskopion ja virheilmoitukset.
- Datariskin stop-polku on selvasti nakyvissa.

## Linear Closeout

Sulje Linear-issue vasta kun:

- repo commit on pushattu
- validointi on kirjattu
- ReportHub-raportti on linkitetty, jos passissa muuttui launch-, privacy-,
  service- tai workflow-raja
- issue ei sisalla raakaa private evidencea

## Known Current Gates

- WordPress, Hostinger ja WooCommerce pysyvat `JEE-8`-paatogaten takana.
- Checkout, ajanvaraus, asiakastilit ja CRM eivat kuulu ensijulkaisuun.
- Email-only intake on nykyinen turvallinen palvelumalli.
- Markdown-artikkelit ovat trusted repo contentia. Jos sisalto siirretaan
  myohemmin CMS:aan tai ulkoiseen editoriin, HTML/sisalto-sanitointi
  paatetaan erikseen ennen julkaisua.
