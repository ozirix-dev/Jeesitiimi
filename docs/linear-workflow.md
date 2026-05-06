# Linear Workflow

Linear on Jeesitiimin suunnittelu-, priorisointi-, roadmap- ja Codex-
tyojonokerros.

Linear ei ole lahdekoodin, pysyvien teknisten paatosten, asiakasdatan,
laskutuksen tai audit-evidencen source of truth.

Kanoniset pinnat pysyvat erillaan:

- GitHub-repo: koodi, commitit, pull requestit, CI ja tekniset docsit.
- Repo `docs/`: pysyvat Jeesitiimi-paatokset, workflowt ja strategia.
- ReportHub: audit-raportit, pass evidence ja cross-repo handoffit.
- Linear: suunnittelu, priorisointi, roadmap-ryhmittely ja Codex-tyojono.

Kayta Linearia kevyesti alkuvaiheessa. Jeesitiimi ei tarvitse raskasta
asiakas-CRM:aa ennen kuin palvelupolku, laskutus ja tietosuojarajat on
todistettu.

## Target Setup

Tavoiteltu Linear-rakenne:

- team key: `JEE`
- team name: `Jeesitiimi`
- team id: `abb019e4-d2ab-41ba-b2ee-1913269567c6`
- primary project: `Jeesitiimi Public Launch`
- project id: `9e7d7e22-4319-4263-806f-bac186afea7e`
- project URL:
  <https://linear.app/codex-ui-harness/project/jeesitiimi-public-launch-4b2f3903b9fd>
- GitHub repository: `ozirix-dev/Jeesitiimi`
- repository role: public site source repo, ellei erillinen human decision muuta
  sita

Toteutustila 2026-05-05:

- Jeesitiimi-repoon on lisatty Linear workflow -dokumentaatio ja aloitusjono.
- Linear Desktop on asennettu paikallisesti: `C:\Program Files\Linear\Linear.exe`.
- `linear` / `linear-cli` ei ollut kaytossa PATHissa tassa tarkistuksessa.
- `npx @kyaukyuai/linear-cli` toimii, kun `LINEAR_API_KEY` annetaan
  prosessikohtaisesti K-vaultista.
- Linear-tyokalut pystyivat lukemaan olemassa olevat tiimit ja projektit.
- `Jeesitiimi` / `JEE` -tiimi on luotu Linear CLI:lla.
- `Jeesitiimi Public Launch` -projekti on luotu ja sidottu `JEE`-tiimiin.
- Labelit on luotu `JEE`-tiimiin Jeesitiimin launch- ja service-painotuksella.
- Aloitusissue-setti `JEE-1` ... `JEE-13` on luotu projektiin.
- `JEE`-tiimilla on Linear-oletusworkflow:
  `Backlog`, `Todo`, `In Progress`, `In Review`, `Done`, `Canceled`,
  `Duplicate`.
- PCH-mallista sovelletut tilat on lisatty:
  `Triage`, `Accepted`, `Ready for Codex`, `In Codex Pass`, `Review / Audit`,
  `Blocked`, `Parked / Later`.
- Oletustiloja ei poistettu. Jeesitiimi-tyojono kayttaa ensisijaisesti
  sovellettuja JEE-tiloja ja `Done`-tilaa.

Workspace URL voi edelleen nayttaa organisaation urlKeyta `codex-ui-harness`.
Se ei tarkoita, etta Jeesitiimi-tyot kuuluvat UIH-tiimiin.

## Plan And Billing Note

Tilanne 2026-05-05:

- Workspace on Linear Free planilla.
- UI naytti Business trialin, jota oli jaljella noin 29 paivaa.
- Todennakoinen myohempi valinta on Basic plan, noin `$12` per user/month.
- Free planin rajat vaikuttavat erityisesti issue-maaraan ja tiimien maaraan;
  tasta syysta Jeesitiimille pidetaan alkuvaiheessa vain yksi projekti ja kevyt
  issue-seed.
- Ala rakenna Jeesitiimiin Linear-riippuvaista workflowta, joka edellyttaa
  Business-planin ominaisuuksia ilman erillista paatosta.

## GitHub Integration

Oletusmalli, kun `JEE`-issue on olemassa:

- branch: `jee-123-short-slug`
- commit subject: `JEE-123: Short summary`
- PR title tai body sisaltaa `JEE-123`

Direct-main `cpr` on sallittu vain, kun kayttaja erikseen pyytaa nopeaa
`cpr`-passia eika vahvaa PR-linkitysta tarvita. Tällöin Linear-issueen lisataan
kommentti, jossa mainitaan commit, validointi ja ReportHub-raportti.

GitHubia ei kayteta:

- customer datan, raw screenshotien, mailbox contents -aineiston, laskujen,
  recovery key -materiaalin tai salasanojen tallentamiseen
- Git-historian uudelleenkirjoittamiseen
- GitHub issueiden massaluontiin Linearin rinnalle ilman erillista tarvetta

## Workflow States

Kayta Jeesitiimin issueissa tata tulkintaa:

- `Triage`: uusi idea, ei viela hyvaksytty tyoksi.
- `Accepted`: todellinen tyokohde, scope voi viela tarvita teroitusta.
- `Ready for Codex`: riittava konteksti Codex-passiin.
- `In Codex Pass`: Codex tai agentti tekee passia.
- `Review / Audit`: toteutus, copy, validointi tai evidence odottaa tarkistusta.
- `Blocked`: konkreettinen blocker, lupa, mailbox, domain, DNS, privacy, tyokalu
  tai data puuttuu.
- `Done`: hyvaksytty evidence on olemassa ja durable pinnat paivitetty.
- `Parked / Later`: validi idea, mutta ei nykyinen tyokohde.

`Done` tarkoittaa:

- repo-docsit tai koodi on paivitetty, jos muutos sita vaati
- validointi on ajettu ja kirjattu
- GitHub PR/commit/CI on linkitetty, kun relevantti
- ReportHub on paivitetty suuremmassa, cross-repo-, policy-, strategy- tai
  launch-passissa
- Linear-issue linkittaa committiin, PR:aan, raporttiin tai durable docsiin
- raw customer/private evidencea ei ole siirretty gitiin, GitHubiin, Lineariin
  tai ReportHubiin

## Labels

Luo `JEE`-tiimille nama labelit, kun tiimi on olemassa.

Core:

- `content`
- `site`
- `service`
- `privacy`
- `contact`
- `Proton`
- `SEO`
- `launch`
- `docs`
- `ReportHub`
- `GitHub-integration`
- `Linear-integration`
- `agent-workflow`
- `roadmap`
- `later`

Safety and evidence:

- `safety`
- `gate`
- `evidence-gap`
- `evidence:sanitized-only`
- `blocked:privacy-missing`
- `blocked:mailbox-missing`
- `blocked:customer-data-risk`
- `blocked:billing-model`

Platform:

- `Vite`
- `Markdown`
- `WordPress-eval`
- `WooCommerce-eval`
- `Hostinger-eval`

Kayta `blocked:customer-data-risk`, jos issue voisi johtaa asiakastietojen,
screenshotien, sarjanumeroiden, laskujen, mailbox-sisallon tai muun yksityisen
evidencen kasittelyyn ilman sovittua tietosuoja- ja retention-mallia.

## Project

Ensimmainen Jeesitiimi-projekti:

- `Jeesitiimi Public Launch`

Project summary:

```text
Guide-first public launch, contact model, privacy/service boundaries, SEO,
article backlog and lightweight service readiness.
```

Project description:

```text
Linear planning project for Jeesitiimi public launch and early service
operations.

Linear is the planning, prioritization and Codex queue layer. GitHub/repo docs
and ReportHub remain durable evidence.

Scope: guide-first publishing, contact setup, privacy/service boundaries, SEO,
article backlog and lightweight service readiness.

Forbidden scope: customer data, private screenshots, passwords, recovery keys,
device serials, raw support evidence, invoices, mailbox contents, hard sales
funnels, checkout/customer accounts and WooCommerce migration without a separate
decision gate.
```

## Initial Issue Seed

Aloitusissue-setti on suunniteltu 2026-05-05. Luo nama Linearissa, kun `JEE`
team on olemassa.

Toteutustila: issue-setti on luotu projektiin `Jeesitiimi Public Launch`.

Kaikkien issueiden oletus:

- team: `JEE`
- project: `Jeesitiimi Public Launch`
- priority: Normal
- initial state: `Triage`, ellei alla muuta mainita
- seuraava tyohon nosto tapahtuu siirtamalla issue `Accepted`- tai
  `Ready for Codex` -tilaan

### JEE-1: Bootstrap Jeesitiimi Linear workflow docs and project map

URL:
<https://linear.app/codex-ui-harness/issue/JEE-1/bootstrap-jeesitiimi-linear-workflow-docs-and-project-map>

Initial status: `In Codex Pass`

Labels: `Linear-integration`, `docs`, `roadmap`, `launch`

Objective: dokumentoi Jeesitiimin Linear workflow repo-docsiin, linkita
README/AGENTS ja varmista, etta Linear/GitHub/ReportHub-roolit ovat selkeat.

Allowed scope: docs-only, ReportHub-raportti, read-only Linear/GitHub-tarkistus.

Forbidden scope: ei asiakasdataa, mailbox-sisaltoa, laskutusta, CRM-mallia tai
WordPress/WooCommerce-migraatiota.

### JEE-2: Proton contact mailbox and DNS setup

URL:
<https://linear.app/codex-ui-harness/issue/JEE-2/proton-contact-mailbox-and-dns-setup>

Initial status: `Accepted`

Labels: `contact`, `Proton`, `privacy`, `blocked:mailbox-missing`, `launch`

Objective: ota kayttoon ensisijainen julkinen osoite
`huolto@jeesitiimi.com` ja dokumentoi Proton MX/SPF/DKIM/DMARC -tila.

Status note 2026-05-05: kayttajan ilmoituksen mukaan Proton-osoitteet ja
Cloudflare-tietueet on tehty osoitteille `oskari@jeesitiimi.com`,
`ministeri@jeesitiimi.com` ja `huolto@jeesitiimi.com`.
Sanitoidussa kuvahavainnossa nakyi samat osoitteet Protonissa seka
Cloudflaressa Protonin MX-, DKIM CNAME-, SPF-, DMARC- ja
verification-tyyppiset rivit. `huolto@jeesitiimi.com` on virallinen
huolto-osoite. Myohempi sanitoitu kuvahavainto varmisti, etta
`huolto@jeesitiimi.com` vastaanotti testiviestin Protonissa 2026-05-05.
Raw mailbox -sisaltoa, otsakkeita tai inbox-kuvaa ei tallenneta repoihin,
Lineariin tai ReportHubiin.

Allowed scope: DNS/mailbox-suunnittelu ja sanitoitu validointi.

Forbidden scope: ei salasanoja, recovery koodeja, mailbox-sisaltoa tai raw DNS
secret -aineistoa repoihin, Lineariin tai ReportHubiin.

### JEE-3: Privacy and data-retention page before forms

URL:
<https://linear.app/codex-ui-harness/issue/JEE-3/privacy-and-data-retention-page-before-forms>

Initial status: `Accepted`

Labels: `privacy`, `service`, `gate`, `blocked:privacy-missing`, `docs`

Objective: luo julkinen tietosuoja- ja datan kasittelyraja ennen lomakkeita,
asiakascaseja tai strukturoitua intakea.

Allowed scope: public copy, service boundaries, retention-periaatteet.

Forbidden scope: ei real customer dataa, ei juridisesti yli lupaavaa copya.

### JEE-4: Contact page with soft triage and mailbox address

URL:
<https://linear.app/codex-ui-harness/issue/JEE-4/contact-page-with-soft-triage-and-mailbox-address>

Initial status: `Ready for Codex`

Labels: `contact`, `site`, `service`, `launch`

Objective: paivita Yhteys-sivu julkaisemaan toimiva yhteysosoite vasta, kun
mailbox on varmennettu, ja pidä sivun sävy ohjaavana eikä myyvana.

Allowed scope: copy, UI, SEO metadata, smoke/browser validation.

Forbidden scope: ei lomaketta ennen privacy-gatea, ei kovaa myyntipolkua.

### JEE-5: Service boundary page, no blind repair

URL:
<https://linear.app/codex-ui-harness/issue/JEE-5/service-boundary-page-no-blind-repair>

Initial status: `Accepted`

Labels: `service`, `content`, `safety`, `gate`

Objective: kirjoita "Miten apu etenee" -sivu, joka erottaa omatoimiset ohjeet,
tarkistustilanteet ja datariskin pysahtymisrajat.

Allowed scope: public copy and guide linking.

Forbidden scope: ei hintataulukkoa tai varaus/checkout-polkuja ennen billing-
ja palvelumallin paatosta.

### JEE-6: First public content backlog expansion

URL:
<https://linear.app/codex-ui-harness/issue/JEE-6/first-public-content-backlog-expansion>

Initial status: `Triage`

Labels: `content`, `SEO`, `Markdown`, `launch`

Objective: suunnittele seuraava opasjoukko nykyisten viiden artikkelin jatkoksi
ja priorisoi aiheet, joissa käyttäjä hyötyy ensin turvallisesta ohjeesta.

Allowed scope: article outlines, source list, drafts.

Forbidden scope: ei teknista sisapiirikielta public copyyn.

### JEE-7: Launch QA, SEO and accessibility checklist

URL:
<https://linear.app/codex-ui-harness/issue/JEE-7/launch-qa-seo-and-accessibility-checklist>

Initial status: `Triage`

Labels: `site`, `SEO`, `launch`, `docs`

Objective: tee launch-checklist: build, audit, markdownlint, desktop/mobile,
article audio, sitemap/robots, 404, contact flow and copy tone.

Allowed scope: QA docs and safe UI fixes.

Forbidden scope: ei alustamigraatiota saman issuen sisalla.

### JEE-8: Platform decision revisit gate

URL:
<https://linear.app/codex-ui-harness/issue/JEE-8/platform-decision-revisit-gate>

Initial status: `Parked / Later`

Labels: `roadmap`, `WordPress-eval`, `WooCommerce-eval`, `Hostinger-eval`,
`later`

Objective: maarita ehdot, joilla WordPress/Hostinger/WooCommerce arvioidaan
uudelleen: editoritarve, monen kirjoittajan workflow, maksetut palvelupaketit,
checkout, asiakastilit tai CRM-tarve.

Allowed scope: decision memo and vendor/source review.

Forbidden scope: ei WordPress-, Hostinger- tai WooCommerce-migraatiota ilman
uutta human decisionia.

### JEE-9: Production deep-link and metadata validation

URL:
<https://linear.app/codex-ui-harness/issue/JEE-9/verify-production-deep-links-and-deployment-metadata>

Initial status: `Ready for Codex`

Labels: `site`, `SEO`, `launch`

Objective: varmista, etta production direct URL:t palauttavat oikean app shellin
ja reittikohtaiset metatiedot.

Allowed scope: build-putken metadata-korjaus, deployment-readback, repo-docsit
ja sanitoitu Linear/ReportHub-closeout.

Forbidden scope: ei DNS-muutoksia, ei raakaa private evidencea, ei
Cloudflare-asetusten destruktiivisia muutoksia.

Closeout: commit `bee3965` lisasi staattisen route metadata -prerenderin.
Tuotannosta varmennettiin 2026-05-05, etta apex ja www palauttavat
reittikohtaiset title/canonical-metat etusivulle, yhteyssivulle,
tietosuojasivulle ja Windows Update -artikkelille.

### JEE-10: Content expansion 2: approachable self-help guides

URL:
<https://linear.app/codex-ui-harness/issue/JEE-10/content-expansion-2-approachable-self-help-guides>

Initial status: `In Codex Pass`

Labels: `content`, `SEO`, `Markdown`, `launch`

Objective: julkaise seuraava guide-first-artikkelijoukko: Windows ei kaynnisty,
varmuuskopio ulkoiselle levylle, OneDrive-kansion riskit ja epailyttava
selainilmoitus.

Allowed scope: Markdown-artikkelit, roadmap-paivitys, generated content,
sitemap ja validointi.

Forbidden scope: ei kovia korjausohjeita ilman varmistus- ja stop-polkuja, ei
customer dataa, ei raw screenshotteja, ei kovaa myynticopya.

### JEE-11: Service boundary polish without booking or checkout

URL:
<https://linear.app/codex-ui-harness/issue/JEE-11/service-boundary-polish-without-booking-or-checkout>

Initial status: `Accepted`

Labels: `service`, `site`, `contact`, `privacy`

Objective: teravoita julkinen palveluraja ilman ajanvarausta, checkoutia tai
CRM-mallia.

Etäapu decision 2026-05-05: kyllä, sovitusti ja tarpeen mukaan. Ensisijainen
väline on Microsoft Quick Assist; varalla Chrome Remote Desktop ja RustDesk.
Alkuvaiheessa ei pysyvää valvomatonta etäyhteyttä. Datariskissä ei anneta
etäapua ennen varmistus- tai riskitarkistusta.

Pricing decision 2026-05-05: case-based pricing, no open-ended hourly billing
in the first public model. Email first assessment: 0 euros. Light remote-help
case: 39 euros. Basic support or diagnostic case: 79 euros. Data-risk
assessment: from 59 euros. Extra work is agreed before it starts.

Service area decision 2026-05-05: remote help is allowed by agreement for
cases that fit remote handling. Physical help, device drop-off, pickup and
home visits are initially limited to Luhanka, Joutsa and Sysmä by agreement
only. Do not publish the private home address on the public site; share visit
or drop-off details only after case triage.

Soft launch copy decision 2026-05-05: public pages may show guide content,
contact path, case-based pricing principle and "agreed before work" wording.
Public pages should not show exact case prices, the precise local-area list,
private address or strong pickup/home-visit promises until the operating model
is more proven.

Needs human input before final public claims: travel/pickup/home-visit pricing.

### JEE-12: Analytics and search console decision gate

URL:
<https://linear.app/codex-ui-harness/issue/JEE-12/analytics-and-search-console-decision-gate>

Initial status: `Triage`

Labels: `SEO`, `privacy`, `launch`, `roadmap`

Objective: paata kevyin mittausmalli ilman tracking-ylilyontia.

Forbidden scope: ei tracking-scripteja, mainospikseleita tai asiakasprofilointia
ennen privacy/cookie-vaikutusten ymmartamista.

### JEE-13: Trust and privacy polish for public launch

URL:
<https://linear.app/codex-ui-harness/issue/JEE-13/trust-and-privacy-polish-for-public-launch>

Initial status: `Accepted`

Labels: `privacy`, `launch`, `site`, `docs`

Objective: tee sivustosta viimeistellympi ja turvallisemman tuntuinen ilman
lomakkeita tai lisa-dataa.

Allowed scope: privacy-copy, footer/nav, 404, search empty state, article list
copy ja turvallisen yhteydenoton rajat.

### JEE-14: Article audio Finnish voice fallback and reader guidance

URL:
<https://linear.app/codex-ui-harness/issue/JEE-14/article-audio-finnish-voice-fallback-and-reader-guidance>

Initial status: `In Codex Pass`

Labels: `site`, `launch`, `docs`

Objective: viimeistele artikkelien selaimessa toimiva puhetoisto niin, etta
Windowsin Microsoft Heidi on ensisijainen suomenkielinen valinta silloin kun
se loytyy, mutta aanen valinta pysyy kielipohjaisena eika lukitu yhteen nimeen.

Fallback order:

- `fi-FI` local voice, prefer name containing `Heidi`
- any `fi-FI` voice
- any `fi-*` voice
- browser/default or English voice with a clear warning
- no speech support: non-blocking message and normal article reading

Allowed scope: `ArticlePage` audio selection, audio status copy, launch
checklist/docs and browser smoke validation.

Forbidden scope: no paid/cloud TTS integration, no customer data, no secrets
and no Cloudflare production changes in this issue.

### JEE-15: Cloudflare cached article audio proof of concept

URL:
<https://linear.app/codex-ui-harness/issue/JEE-15/cloudflare-cached-article-audio-proof-of-concept>

Initial status: `Accepted`

Labels: `site`, `launch`, `privacy`, `gate`

Objective: suunnittele ja myohemmin testaa Cloudflare-valitteinen
artikkeliaudio, jotta Jeesitiimi ei ole riippuvainen vain kayttajan selaimen
tai Windowsin paikallisista aanista.

Target architecture:

- Cloudflare Pages jatkaa sivuston julkaisupintana.
- Worker tai Pages Function voi tarjota reitin kuten
  `/audio/articles/<slug>.mp3`.
- Endpoint hyvaksyy vain tunnetut julkaistut artikkelislugit, ei kayttajan
  vapaata tekstia.
- Audio cachetetaan tai tallennetaan slug + content hash -avaimella
  Cloudflare-cacheen tai R2:een.
- Selain-TTS ja normaali tekstiluku jaavat fallbackiksi, jos pilviaudio ei ole
  saatavilla.

Provider gate:

- Tarkista Cloudflare Workers AI:n TTS vain jos suomen kieli ja laatu voidaan
  varmistaa virallisista lahteista ja testilla.
- Jos Cloudflare-native TTS ei sovi suomenkieliseen artikkeliaudioon, arvioi
  Cloudflare AI Gateway + ElevenLabs multilingual TTS.
- OpenAI TTS tai muu provider jaa varavaihtoehdoksi erillisen lahde- ja
  kustannustarkistuksen jalkeen.

Privacy/customer-data gate: TTS:lle saa lahettaa vain julkisen artikkelin
tekstia. Asiakasdataa, tukipyyntoja, mailbox-sisaltoa, screenshotteja,
laitetietoja tai private evidencea ei kayteta. Cloudflare/AI Gateway
logging- ja provider-retention -asetukset tarkistetaan ennen tuotantokayttoa.

Forbidden scope: no production Cloudflare write, DNS/routing/security/billing
change, API key in repo, customer/support/private text to TTS or hard
dependency on a paid provider without a separate decision.

## Issue Handoff Template

Kayta tata mallia jokaisessa actionable JEE-issuessa:

```markdown
Objective:
Allowed scope:
Forbidden scope:
Relevant repo docs:
Privacy/customer-data gate:
Required validation:
Required evidence:
ReportHub update:
GitHub linking:
Expected final status:
Commit policy:
```

Issueen ei kirjata:

- salasanoja, avaimia, tokeneita tai recovery materiaalia
- customer dataa, mailbox contents -aineistoa tai raw support evidencea
- raw screenshotteja, raw OCR:aa, raw UIA dumppeja tai screen recordingia
- laskuja, henkilötietoja, sarjanumeroita tai laitteen private evidencea

## Linear Tool Rule

Codexissa Linear-issueiden luonti ja paivitys tehdään ensisijaisesti suoralla
Linear-tyokalulla `mcp__codex_apps__linear._save_issue`, kun `JEE`-tiimi on
olemassa.

Jos Linear OAuth, tiimin luonti, GitHub App install, MFA, billing,
workspace-permission tai puuttuva connector estaa toiminnon:

- kirjaa blocker tahan dokumenttiin tai ReportHubiin
- ala vaita, etta Linear-objektit on luotu
- jatka turvallista repo-/ReportHub-tyota
- palaa Linear-objektien luontiin vasta, kun human/admin action on tehty

## Codex Pass Lifecycle

1. Lue Linear issue, repo-docsit ja viimeisin relevantti ReportHub-raportti.
2. Varmista paikallinen git status ennen editointia.
3. Pida issue `In Codex Pass` -tilassa passin ajan, jos Linear-paivitys on
   kaytossa.
4. Pida privacy ja customer-data boundary voimassa.
5. Paivita kapein oikea repo-doc, jos passissa muuttuu policy, workflow, tool
   selection, privacy, contact, billing tai platform decision.
6. Aja kapein relevantti validointi.
7. Kirjoita ReportHub-raportti suuremmasta, cross-repo-, policy-, strategy- tai
   launch-passista.
8. Commit/push vain, kun task tai kayttaja antaa siihen luvan.
9. Avaa PR, kun tarvitaan luotettava Linear/GitHub-linkki.
10. Siirra issue `Review / Audit`- tai `Done`-tilaan vasta, kun evidence on
    olemassa.
