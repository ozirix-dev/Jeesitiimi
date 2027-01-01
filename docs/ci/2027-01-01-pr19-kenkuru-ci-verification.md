# Jeesitiimi PR 19 – Kenkuru CI -tulosten itsenäinen verifiointi

Tämä tiedosto täydentää tiedostoa
[2027-01-01-pr19-kenkuru-ci-plan.md](2027-01-01-pr19-kenkuru-ci-plan.md).
Se ei korvaa alkuperäistä tallennusta vaan kirjaa Windows-työasemalla
tehdyn itsenäisen uusinnan tulokset ja tarkennukset.

Verifiointi tehtiin 2027-01-01 klo 03:07–03:20 (+02) työasemalla
OZIRIX-WIN11. Tiedosto ei anna lupaa yhdistämiseen, julkaisuun tai
tuotantotoimiin. PR #19 pysyy Draft-tilassa.

## Verifioidut revisiot

| Kohde | Arvo | Tila |
| --- | --- | --- |
| HEAD | `22210e43b65c445a98e2bc0c2d4ca5351a695cab` | vahvistettu |
| BASE | `35e601b46612643c3a25e937fcca6821c24e44e3` | vahvistettu |
| HEAD-puu | `9f76250b22fc8d278131e299eddaa2a0e98ac6c7` | vahvistettu |
| Testiyhdistelmä | `80d432f1acdf40b6029648281391f4d865570c85` | vahvistettu |
| Testiyhdistelmän vanhemmat | `[BASE, HEAD]` | vahvistettu |
| Muuttunut polku | `docs/2027-ai-course-roadmap.md` | vahvistettu |
| Live `main` verifioinnin alussa | `ce46450b548c240e33cd5649f0c93910b0d16a49` | vahvistettu |
| Kenkuru-ohjain | `b8641fe3e202b331551677930f1d6eb4c59e6117` | vahvistettu |

PR #19 oli verifioinnin aikana `open`, `draft` ja `mergeable`.
`mergeable_state` oli `unstable` hosted-tarkistuksen vuoksi.

## Kenkuru CI -check

Check `164316775236` luettiin takaisin GitHubista ja sen sidonta varmistettiin:

- app `kenkuru-ci` (`6230905`), conclusion `success`, status `completed`
- `head_sha` = HEAD, BASE = `35e601b…`, testiyhdistelmä = `80d432f…`,
  tree = `9f76250…`
- summary sisältää BASE, HEAD, Test merge, Tree ja Controller
- paikallinen kuitti `%LOCALAPPDATA%\Kenkuru\CI\check-app-Jeesitiimi-164316775236.json`
  täsmää checkin sisältöön

Check on siis sidottu juuri tähän revisiopariin, ei aiempaan tai
myöhempään versioon. Se kattaa vain repository integrity -profiilin.

## Docs-tason tarkistukset

Ajo tehtiin erillisessä puhtaassa checkoutissa
`D:\Temp\kenkuru-pr19-20270101` exact HEADille. Worktree oli tyhjä
(`git status --porcelain --ignored --untracked-files=all`),
origin oli `https://github.com/ozirix-dev/Jeesitiimi.git` ja
`merge-base BASE HEAD` = BASE.

- `pwsh -NoProfile -File scripts/lint-markdown.ps1`
  - markdownlint-cli2 v0.25.0 (markdownlint v0.42.2)
  - `Linting: 320 files`, `Summary: 0 issues in 0 files`
  - exit 0
- Kiinnitetty versio suoraan välimuistista
  (`markdownlint-cli2 0.24.1`)
  - `Linting: 320 files`, `Summary: 0 issues in 0 files`
  - exit 0
- `git diff --check BASE HEAD`: tyhjä tuloste, exit 0

Tarkennus alkuperäiseen tallennukseen: tämä ajo käytti reposkriptiä
`scripts/lint-markdown.ps1` `pwsh`:llä, joten myös skriptin oma
käynnistyspolku tuli todennetuksi Windowsissa.

Main-haaran nykytila (`ce46450b…`) tarkistettiin samalla menetelmällä:
`Linting: 320 files`, `Summary: 0 issues in 0 files`, exit 0.

## NOT RUN

- `npm ci`
- `npm audit`
- `npm test`
- `npm run build`

Nämä eivät kuulu `level=docs` -tasoon tälle muutokselle.

## Hosted CI erotettuna

Hosted `Verify` -ajo 53049941660 HEADille `22210e4…`:

- conclusion `failure`, `run_attempt` 1, kesto noin 2 sekuntia
- job `Jeesitiimi verification` (`164269577888`): `steps` tyhjä
- `runner_name` tyhjä, label `ubuntu-latest`
- tulkinta: vika ennen ensimmäistä askelta, ei Markdown-testin tulos
- uusintaa ei tehty eikä ajoa peruttu

Push-eventin ajoja ei syntynyt suunnitelmacommitista `ce46450b…`
(viesti sisälsi `[skip ci]`). Uusin push-eventin ajo on `35e601b…`
(53043997532). Uusin pull_request-ajo on `6ae76dd…` (53059935621)
PR:stä #20, ei tästä PR:stä.

## Tarkennus Kenkuru-ajoyritykseen

Verifioinnin aikana ajettiin `kenkuru_repos.py check` ilman `--apply`
-valitsinta kaksi kertaa. Molemmat päättyivät `HOLD TimeoutError`
(exit 1) `api.github.com`-yhteyden vuoksi noin 23 sekunnissa.
Kirjoitusta ei tehty eikä yrityskirjausta syntynyt.

Tämä ei ole tarkistustulos eikä muuta julkaistua checkiä. Sama ajo ei
voisi enää onnistua, koska live `main` on `ce46450b…` eikä `35e601b…`;
ohjain vaatisi uuden BASE-arvon.

## Ankkurivika

Ankkuri `D:\Projects\Staging\RepoGuard-Checkouts\Jeesitiimi` on edelleen
rikki: HEAD `0e2c6bd`, 83 stagettua poistoa, ei puhdas checkout.
Ajastettu jono `Kenkuru CI - PR checks` on tilassa Ready ja viimeisin
tulos `0`, mutta Jeesitiimin osalta tulos on `receipts.json`-kentässä
`Jeesitiimi-19` = `hold` / `checkout drift`.

Ankkuria, ohjainta ja `receipts.json`-tiedostoa ei muutettu.

## Avoimet kohdat

- Hosted Verify -infravian juurisyy on selvittämättä.
- Ankkurin korjaus ja ajastetun jonon palautuminen ovat avoimia.
- Myöhempi Kenkuru-ajo tarvitsee uuden BASE-arvon.
- PR #19 on edelleen Draft eikä sitä ole yhdistetty.
