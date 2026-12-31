---
title: "GitHub Personal Access Token – luonti ja käyttö"
excerpt: "Luo rajattu GitHub-token ja suojaa tunnistetiedot."
slug: github-pat
publishedAt: "2026-12-31"
status: published
author: Jeesitiimi
tags: [Cloud, GitHub]
---

## Milloin tokenia tarvitaan?

Käytä ensisijaisesti GitHub CLI:n selainkirjautumista tavalliseen kehitykseen. PAT on salasanan kaltainen tunniste rajattuun Git- tai API-käyttöön. Pitkäikäiseen organisaatiointegraatioon harkitse GitHub Appia.

## Luo fine-grained token

1. Avaa [GitHubin token-lomake](https://github.com/settings/personal-access-tokens/new).
2. Anna kuvaava nimi, esimerkiksi Cloud Shell harjoitus. Valitse lyhyt voimassaoloaika, esimerkiksi 30 päivää.
3. Valitse oikea Resource owner ja Only select repositories. Valitse vain tarvittavat repot.
4. Anna Contents: Read-only lukemiseen tai Read and write, jos työn on tarkoitus tehdä push. Pull requests ja Issues vain tarpeeseen. Älä anna hallintaoikeuksia oletuksena. Organisaatio voi vaatia hyväksynnän.
5. Luo token ja tallenna se hyväksyttyyn salasanaholviin. Älä liitä tokenia keskusteluun, URL-osoitteeseen, komentohistoriaan tai repoon.

## Käytä turvallisesti

GitHub CLI:n yksittäiselle komennolle Bashissa:

```bash
(
  set +x
  read -rsp 'GitHub token: ' GH_TOKEN
  printf '\n'
  export GH_TOKEN
  gh api user --jq .login
)
```

Syöte ei näy päätteessä eikä jää komentohistoriaan. Aliprosessin päättyessä muuttuja poistuu sen ympäristöstä. Älä käytä jaettua tai epäluotettavaa konetta. GitHub CLI suosittelee fine-grained tokenille GH_TOKEN-muuttujaa; selainkirjautuminen on tavalliseen Git-työhön usein helpompi. Älä tulosta tokenia.

## Virheet ja peruuttaminen

401: tarkista vanheneminen ja tunniste. 403 tai 404: tarkista repo, omistaja, oikeudet ja organisaation hyväksyntä. Älä laajenna oikeuksia sokkona. Jos token vuotaa, peruuta se heti GitHubin asetuksista ja luo uusi tarvittaessa. Tarkista myös tapahtumalokit.

[GitHubin virallinen ohje](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens). [Cloud Shell -opas](/articles/google-cloud-shell).
