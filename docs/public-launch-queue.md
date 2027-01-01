# Public Launch Queue

> Historiallinen huoltosivuston työjono. Uudistuksessa käytetään [oppimisympäristön tarkistuslistaa](launch-checklist.md).

Tama dokumentti kokoaa Jeesitiimin ensimmaisen Linear-ohjatun launch-jonon.

Linear on jonon suunnittelu- ja priorisointikerros. Tama repo pysyy durable
source of truthina. Jos Linearissa ja tassa dokumentissa on ristiriita, paivita
ensin repo-doc ja kirjaa sen jalkeen sanitoitu Linear/ReportHub-paivitys.

## Tilan päivitys 2027-01-01

Tämän dokumentin alkuperäinen jono on 2026-05-05/06 -tasolla. Sittemmin
sivusto on kasvanut huoltosivustosta oppimisympäristöksi. Nykyinen
toteutunut tila:

- 72 artikkelia (50 suomeksi, 22 englanniksi)
- 124 wiki-käsitettä molemmilla kielillä
- 240 oppituntia, 66 opasta
- 498 staattista HTML-sivua, 20 564 tarkistettua sisäistä viitettä
- hakutoiminto, kieliparit, artikkelien puhetoisto ja offline-julkaisu
- Revo 11/10 -levytilatutkimus ladattavine aineistoineen
- saavutettavuusportti (axe) osana CI:tä
- branch protection: `main` vaatii vihreän `Jeesitiimi verification` -checkin

Alkuperäiset JEE-1 … JEE-15 -kuvaukset säilytetään historiana. Niiden
tilat eivät enää vastaa nykytilaa, eikä tätä dokumenttia pidä käyttää
ajantasaisena työjonona. Ajantasainen työjono on GitHubin avoimet PR:t
ja `docs/content-roadmap.md`.

## Current Status

Jeesitiimi on guide-first public site. Nykyinen Vite/Markdown-malli pysyy
ensisijaisena alustana seuraavaan julkaisuun.

Seuraavat paatokset on kirjattu:

- nykyinen React/Vite + Markdown riittaa nyt
- WordPress/Hostinger arvioidaan vasta, kun CMS-editorityolle on todellinen
  tarve
- WooCommerce arvioidaan vasta, kun maksetut palvelupaketit ja checkout-tarve
  on todistettu
- Linear sopii sisaiseksi backlogiksi, ei CRM:ksi
- Proton-yhteysosoitteista virallinen huolto-osoite on
  `huolto@jeesitiimi.com`
- Proton/Cloudflare-tietueet on kayttajan ilmoituksen ja sanitoidun
  kuvahavainnon mukaan tehty osoitteille
  `oskari@jeesitiimi.com`, `ministeri@jeesitiimi.com` ja
  `huolto@jeesitiimi.com`; Cloudflaressa nakyi Protonin MX-, DKIM CNAME-,
  SPF-, DMARC- ja verification-tyyppiset rivit
- sanitoitu mail-flow-readback varmisti 2026-05-05, etta
  `huolto@jeesitiimi.com` vastaanotti testiviestin Protonissa
- etäapu on lukittu 2026-05-05 linjaan: kyllä, sovitusti ja tarpeen mukaan;
  ensisijainen väline on Microsoft Quick Assist, varalla Chrome Remote Desktop
  ja RustDesk; alkuvaiheessa ei pysyvää valvomatonta etäyhteyttä eikä etäapua
  datariskissä ennen varmistus- tai riskitarkistusta
- hinnoittelu on lukittu 2026-05-05 case-malliin, ei avoimeen
  tuntiveloitukseen: alkuarvio sähköpostilla 0 euroa, kevyt etäapu-case
  39 euroa, perus huolto- tai selvityscase 79 euroa ja datariskin arvio
  alkaen 59 euroa; lisätyö sovitaan aina ennen tekemistä
- toiminta-alue on lukittu alkuun malliin: etäapu sovitusti tilanteisiin,
  jotka sopivat etänä katsottaviksi; paikan päällä tehtävä apu, laitteen
  tuonti, nouto ja kotikäynti vain sovitusti Luhangan, Joutsan ja Sysmän
  alueella; tarkkaa kotiosoitetta ei julkaista sivulla
- public service copy on pidetty soft launch -tilassa: sivusto julkaisee
  oppaat ja yhteydenoton, mutta ei näytä tarkkoja hintoja, lähialuelistaa,
  kotiosoitetta tai vahvaa nouto-/kotikäyntilupausta
- Facebook-sivu Jeesitiimille on kirjattu myöhemmäksi kanavatyöksi; sitä ei
  lisätä julkisiin linkkeihin ennen kuin sivu on perustettu ja kanavan rooli
  on päätetty
- seuraava sisaltolaajennus on aloitettu julkaisemalla ensiaiheet:
  Windows Update jumissa, ulkoinen levy ei nay ja BitLocker palautusavain
- launch-checklist ja content-roadmap on kirjattu repo-docseihin
- tuotannon direct URL -tarkistus naytti ensin 2026-05-05, etta deep-linkit
  palauttivat 200 mutta raaka HTML oli geneerinen; buildiin lisattiin
  staattinen route metadata -prerender ja commit `bee3965` varmennettiin
  tuotannossa seka deployment-URL:lla etta apex/www-domaineilla
- `JEE-10` kaynnisti seuraavan sisaltolaajennuksen: Windows ei kaynnisty,
  varmuuskopio ulkoiselle levylle, OneDrive-kansion riskit ja epailyttavat
  selainilmoitukset
- `JEE-14` viimeistelee selaimen oman artikkeliaudion: Heidi on ensisijainen
  Windows-aanivalinta, mutta toteutus kayttaa kielipohjaista fallbackia eika
  lukitse toimintaa yhteen aanen nimeen
- `JEE-15` varaa erillisen Cloudflare-valitteisen artikkeliaudio-PoC:n:
  tarkoitus on selvittaa Worker/Pages Function + cache/R2 + TTS-provider
  -malli vain julkisille artikkeleille, ei kayttajan vapaalle tekstille

## Linear Setup Status

Target:

- team: `Jeesitiimi`
- key: `JEE`
- team id: `abb019e4-d2ab-41ba-b2ee-1913269567c6`
- project: `Jeesitiimi Public Launch`
- project id: `9e7d7e22-4319-4263-806f-bac186afea7e`
- project URL:
  <https://linear.app/codex-ui-harness/project/jeesitiimi-public-launch-4b2f3903b9fd>

Status 2026-05-05:

- repo-docsit ovat valmiit Linear-kayttoonottoa varten
- Linear Desktop on asennettu, mutta Linear CLI ei ollut PATHissa
- `npx @kyaukyuai/linear-cli` toimii K-vaultin Linear API keylla
- `JEE`-tiimi on luotu
- `Jeesitiimi Public Launch` -projekti on luotu
- labelit on luotu
- issueiden `JEE-1` ... `JEE-13` luonti on tehty
- PCH-mallista sovelletut workflow-tilat on lisatty:
  `Triage`, `Accepted`, `Ready for Codex`, `In Codex Pass`, `Review / Audit`,
  `Blocked`, `Parked / Later`
- oletustiloja ei poistettu; kayta JEE-tyojonossa ensisijaisesti sovellettuja
  tiloja ja `Done`-tilaa

Status update 2026-05-06:

- issueiden `JEE-14` ja `JEE-15` luonti on tehty
- `JEE-14` aloitettiin selaimen puhetoiston fallback-parannuksena
- `JEE-15` jaa `Accepted`-tilaan Cloudflare-audio-PoC:n provider-, privacy-,
  logging- ja cost-gatea varten

## Recommended Issue Order

| Order | Planned Linear | Work | Initial state | Next safe action |
| --- | --- | --- | --- | --- |
| 1 | `JEE-1` | Bootstrap Jeesitiimi Linear workflow docs and project map | `Done` when this docs pass is committed | Link repo docs, ReportHub and future Linear project |
| 2 | `JEE-2` | Proton contact mailbox and DNS setup | `Done` after visual Proton/Cloudflare evidence and mail-flow readback | Keep secrets and mailbox contents out of repos |
| 3 | `JEE-3` | Privacy and data-retention page before forms | `Accepted` | Draft public privacy/data boundary |
| 4 | `JEE-4` | Contact page with soft triage and mailbox address | `Done` after privacy gate and mailbox readback | Keep contact page email-only for now |
| 5 | `JEE-5` | Service boundary page, no blind repair | `Accepted` | Explain help flow and stop points |
| 6 | `JEE-6` | First public content backlog expansion | `Done` after first expansion and roadmap | Continue next topics from `docs/content-roadmap.md` |
| 7 | `JEE-7` | Launch QA, SEO and accessibility checklist | `Done` after checklist, SEO fixes and validation | Use `docs/launch-checklist.md` before broad publishing |
| 8 | `JEE-8` | Platform decision revisit gate | `Parked / Later` | Revisit WordPress/WooCommerce only when triggers are true |
| 9 | `JEE-9` | Production deep-link and metadata validation | `Done` after static metadata deploy verification | Continue launch work from content/service roadmap |
| 10 | `JEE-10` | Content expansion 2: approachable self-help guides | `In Codex Pass` | Publish next four public guides and validate |
| 11 | `JEE-11` | Service boundary polish without booking or checkout | `Accepted` | Remote-help, pricing, service area and public service wording set; needs travel/pickup/home-visit pricing |
| 12 | `JEE-12` | Analytics and search console decision gate | `Triage` | Decide measurement model without tracking overreach |
| 13 | `JEE-13` | Trust and privacy polish for public launch | `Accepted` | Tighten trust/privacy copy after content pass |
| 14 | `JEE-14` | Browser article audio fallback and reader guidance | `In Codex Pass` | Prefer Heidi when available, keep language fallback, and show clear user guidance |
| 15 | `JEE-15` | Cloudflare cached article audio proof of concept | `Accepted` | Evaluate known-slug audio endpoint, cache/R2, provider privacy and fallback before implementation |

## Stop Rules

Pysahdy ja merkitse issue `Blocked`, jos seuraava askel vaatisi:

- customer datan, mailbox-sisallon, laskujen, recovery keyn tai salasanojen
  tallentamista Lineariin, GitHubiin tai ReportHubiin
- julkista lomaketta ennen privacy- ja retention-saeaantoja
- checkoutia tai asiakastilia ennen billing- ja palvelumallin paatosta
- WordPress-, Hostinger- tai WooCommerce-migraatiota ilman erillista decision
  gatea
- kovaa myynticopya, joka ohittaa Jeesitiimin "ohje ensin, pysahdy
  datariskissa" -linjan

Stop ei ole failure, jos se suojasi asiakkaan dataa, sivuston luotettavuutta
tai palvelumallin selkeytta.
