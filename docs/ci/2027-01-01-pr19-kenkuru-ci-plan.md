# Jeesitiimi PR 19 – Kenkuru CI -suunnitelma ja tulokset

Tämä tiedosto tallentaa DPR-10000-passin suunnitelman ja vaiheet 0–3.
PR pysyy Draft-tilassa. Tiedosto ei anna lupaa yhdistämiseen, julkaisuun
tai tuotantotoimiin.

Tallennettu: 2027-01-01. Haara: `main`. Commit-viesti sisältää `[skip ci]`.

## Tavoite

Ajaa PR #19:n vaatimat tarkistukset paikallisella Kenkuru CI -reitillä
tarkoille revisioille, kirjata tulos PR:ään tarkalla SHA:lla ja tallentaa
suunnitelma tähän repoon.

Ei mergeä, ei tuotantojulkaisua, ei GitHub Actions -uusinta-ajoa, ei
HOLDien purkua. PR #19 pysyy Draft-tilassa.

## Revisiot

| Kohde | Arvo |
| --- | --- |
| Repo | `ozirix-dev/Jeesitiimi` (id `1199907170`) |
| PR | https://github.com/ozirix-dev/Jeesitiimi/pull/19 |
| Haara | `docs/2027-ai-course-roadmap` |
| HEAD | `22210e43b65c445a98e2bc0c2d4ca5351a695cab` |
| BASE / live `main` ajon aikana | `35e601b46612643c3a25e937fcca6821c24e44e3` |
| HEAD-puu | `9f76250b22fc8d278131e299eddaa2a0e98ac6c7` |
| Testiyhdistelmä | `80d432f1acdf40b6029648281391f4d865570c85` |
| Testiyhdistelmän vanhemmat | `[BASE, HEAD]` |
| Muuttunut polku | `docs/2027-ai-course-roadmap.md` |
| Luokittelu | `level=docs` (vain `docs/*.md`) |
| Kenkuru-ohjain | `b8641fe3e202b331551677930f1d6eb4c59e6117` |

Exact-BASE-ajo oli mahdollinen vain ennen tämän tiedoston `main`-commitia.
Julkaistu Kenkuru-check on sidottu HEADiin ja testiyhdistelmään. Myöhempi
ajo tarvitsee uuden BASE-arvon.

## Vaiheet

### Vaihe 0 – Preflight

Vain luku. Verkkoportti, PR-tila, testiyhdistelmä, live `main` ja
ohjaimen pinni.

Tulos: GO. Verkko vastasi. PR oli open, draft, mergeable. HEAD, BASE ja
live `main` täsmäsivät. Hosted Verify 53049941660 kirjattiin inventaariona.

Linux-preflight ei nähnyt Windows-ohjainta. Ohjain varmennettiin myöhemmin
vaiheessa 2 työasemalla OZIRIX-WIN11.

### Vaihe 1 – Puhdas checkout ja docs-tason tarkistukset

Erillinen täysi checkout exact HEADille. Markdown-lint ja
`git diff --check` BASE..HEAD.

Tulos: PASS. `npm ci`, `npm audit`, `npm test` ja `npm run build` jätettiin
ajamatta, koska muutos on `level=docs`.

Vaihe 1 ajettiin Linux-ympäristössä. `pwsh` ei ollut saatavilla, joten
`scripts/lint-markdown.ps1` ei käynnistynyt. Lint ajettiin kiinnitetyllä
`npx --yes markdownlint-cli2@0.24.1`.

### Vaihe 2 – Kenkuru CI -ajo ja julkaisu

Esitarkistus ilman kirjoitusta, sitten `--apply` kerran. Takaisinluku
GitHubista.

Tulos: PASS. Check `164316775236`, conclusion `success`, app `kenkuru-ci`.
Rajaus: repository integrity only. `mergeAuthorized` jäi `false`.

### Vaihe 3 – Tulokset PR #19:ään

Yksi PR-kommentti tarkalla HEAD/BASE:lla. Ei PR-kuvauksen muokkausta,
ei Ready-kutsua, ei base-muutosta.

Tulos: PASS. Kommentti:
https://github.com/ozirix-dev/Jeesitiimi/pull/19#issuecomment-8269438778

### Vaihe 4 – Suunnitelma repoon ja raportti

Tämä tiedosto tallennetaan `main`-haaraan viestillä, joka sisältää
`[skip ci]`. ReportHub-raportti kirjoitetaan erikseen.

### Vaihe 5 – Siivous ja lopputila

Tätä vaihetta ei aloitettu tässä tallennuksessa. Väliaikaiset checkoutit
jätettiin paikalleen myöhempää siivousta varten.

## Tarkistusmatriisi

| Tarkistus | Lähde | Vaadittu | Odotettu | Toteutunut |
| --- | --- | --- | --- | --- |
| Luokittelu `level=docs` | `.github/workflows/verify.yml` | kyllä | vain `docs/*.md` | kyllä, yksi polku |
| markdownlint-cli2 0.24.1 | lint-sopimus | kyllä | `Summary: 0 issues` | PASS, 320 tiedostoa, 0 issues |
| `git diff --check` BASE..HEAD | verify.yml | kyllä | puhdas | PASS, tyhjä tuloste |
| Git-integrity + konfliktit + JSON/TOML | `kenkuru_repos.integrity` | kyllä | puhdas, 1 polku | PASS |
| `npm ci` / `npm audit` | verify.yml | ei (`level=docs`) | NOT RUN | NOT RUN |
| `npm test` | verify.yml | ei | NOT RUN | NOT RUN |
| `npm run build` | verify.yml | ei | NOT RUN | NOT RUN |
| Hosted `Verify` | Actions 53049941660 | ei ajeta | FAILURE, infra, ei uusintaa | FAILURE, ei uusittu |

## Todelliset tulokset

### Docs-taso

- Komento: `npx --yes markdownlint-cli2@0.24.1`
- Tulos: `Summary: 0 issues in 0 files`
- `git diff --check 35e601b46612643c3a25e937fcca6821c24e44e3 22210e43b65c445a98e2bc0c2d4ca5351a695cab`: exit 0

### Kenkuru CI / repository integrity

- Check: https://github.com/ozirix-dev/Jeesitiimi/runs/164316775236
- ID: `164316775236`
- App: `kenkuru-ci` (`6230905`)
- Conclusion: `success`
- HEAD: `22210e43b65c445a98e2bc0c2d4ca5351a695cab`
- Summary sisälsi BASE, HEAD, Test merge, Tree ja Controller
- Rajaus: repository integrity only. Projektin docs-tason lint on erillinen
  paikallinen tulos.

### PR-kommentti

- ID: `8269438778`
- Aika: 2027-01-01T00:49:53Z
- Tekijä: `ozirix-dev`
- PR jäi open, draft, unmerged. HEAD ja BASE eivät siirtyneet.

### Hosted Verify

- Ajo: https://github.com/ozirix-dev/Jeesitiimi/actions/runs/53049941660
- Tapahtuma: `pull_request`
- HEAD: `22210e43b65c445a98e2bc0c2d4ca5351a695cab`
- Conclusion: failure
- Kesto: noin 2 s
- Job `Jeesitiimi verification` (`164269577888`): `steps: []`
- Runner tyhjä
- Tulkinta: vika ennen ensimmäistä askelta. Tämä ei ole Markdown-testin tulos.
- Uusintaa ei tehty.

Cloudflare Pages -check HEADilla: success.

## Blockerit

### Hosted-infrastruktuurivika

Hosted Verify 53049941660 epäonnistui runner/job-tasolla ennen ensimmäistä
askelta. Paikallinen Kenkuru-tulos ja docs-tason tarkistukset eivät korjaa
tätä hosted-vikaa. PR:n `mergeable_state` oli `unstable` tämän vian vuoksi.
Juurisyytä ei korjattu tässä passissa. Actions-uusintaa ei tehty.

### Ankkurivika

`D:\Projects\Staging\RepoGuard-Checkouts\Jeesitiimi` oli rikki: HEAD
`0e2c6bd`, 83 stagettua poistoa, ei puhdas checkout. Ajastettu jono
`Kenkuru CI - PR checks` jää Jeesitiimin osalta `checkout drift` -tilaan,
kunnes ankkuri korjataan erikseen. Tämä passi ei korjannut ankkuria
(omistajan päätös). `receipts.json`-kenttä `Jeesitiimi-19` oli
`hold` / `checkout drift`.

### Muut rajat

- Kenkuru-check kattaa vain repository integrity -profiilin.
- Vaiheen 1 lint ajettiin Linuxissa ilman `pwsh`-käynnistystä.
- Exact-BASE-ikkuna päättyy, kun `main` siirtyy tämän tiedoston commitilla.

## Tietoisesti tekemättä

- PR #19:ää ei merkitty Ready-tilaan eikä yhdistetty.
- PR-haaraan tai DPR-sisältöön ei tehty muutoksia.
- Hosted Verify -ajoa ei uusittu eikä peruttu.
- Ankkuria, Kenkuru-ohjainta ja `receipts.json`-tiedostoa ei muutettu.
- Tuotantojulkaisua ei tehty.
- Vaihetta 5 (siivous) ei aloitettu tässä tallennuksessa.
