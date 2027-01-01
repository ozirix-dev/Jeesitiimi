---
title: "GitHub – suojaa main-haara ja pidä tekoälyagentit työhaaroissa"
excerpt: "Rakenna kaksi Rulesets-sääntöä, eriytä agenttien tunnukset ja testaa merge-oikeus erillisessä repossa."
slug: github-main-branch-protection
publishedAt: "2027-01-01"
status: published
author: Jeesitiimi
tags: [GitHub, Security]
---

Kirjoittaja · ChatGPT (pilvi) · main-protection-20270101 · oppaan luonnostelija

## GitHubin tekninen suojaus

Tekoälyagentti voi tehdä muutoksia, testata ja avata pull requestin (PR).
Päähaaran eli mainin yhdistäminen voidaan rajata erilliselle toimijalle.
Pelkkä agentille annettu ohje ei ole tekninen käyttöoikeusraja.

Tarkista [Rulesets-ohjeesta](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
ominaisuuden saatavuus tilauksellasi. Yksityiseen repoon tarvitaan yleensä
GitHub Pro, Team tai Enterprise Cloud.

## 1. Erota omistajan ja agentin tunnukset

GitHub tunnistaa käyttäjän tai sovelluksen, ei näppäimistön takana olevaa
ihmistä. Jos agentti käyttää omistajan GitHub CLI-, VS Code-, SSH- tai
OAuth-tunnusta, palvelin voi käsitellä toimintoa omistajan toimena.

Pidä omistajan tunnistautuminen erillään agentin suoritusympäristöstä.
Käytä agentille erillistä ei-ylläpitäjän identiteettiä tai rajattua GitHub
Appin asennustunnusta. Tarvittaessa rajaa kirjoittaminen koodiin ja PR:iin.
Älä anna agentille Administration: write -oikeutta tai suojaussääntöjen
bypass-oikeutta. Älä säilytä omistajan tunnuksia workflow-salaisuuksissa.
Tarkista sovellusten repo-valinnat sekä OAuth- ja SSH-valtuudet.

## 2. Luo kaksi säännöstöä harjoitusrepossa

Luo ensin yksityinen testirepo, joka sisältää vain kuvitteellista aineistoa.
Avaa Settings → Rulesets → New branch ruleset.
Kohdista molemmat säännöt testin main-haaraan.

| Säännöstö | Valinnat |
| --- | --- |
| Main-integrity | Active, Require a pull request before merging, Block force pushes, Restrict deletions. Bypass-lista tyhjä. |
| Owner-only-merge | Active, Restrict updates. Bypass: vain Repository admin, For pull requests only. |

Jälkimmäisen bypass kelpaa vain, jos ylläpitäjät ovat todella halutut
ihmiset eikä yksikään agentti voi käyttää heidän identiteettiään.
Pidä turvaportit säännössä, jossa ei ole ohitusoikeuksia. Säännöt
toimivat yhdessä. Poista automaattinen merge käytöstä, jos haluat vain
omistajan käynnistämän mergen.

Valitse tarvittava review-määrä ja vanhojen hyväksyntöjen mitätöinti,
keskustelujen ratkaisu sekä luotetun CI:n pakolliset tarkistukset.
Älä vaadi olematonta tarkistusta tai sellaista hyväksyntää, jota
yksinomistajan PR:lle ei voi antaa. Testaa ennen tuotantoon siirtymistä.

## 3. Varmista todellisilla identiteeteillä

Tee kokeet vain synteettisessä testirepossa. Älä yritä kiellettyjä
kirjoituksia tuotantoon. Käytä jokaista todellista agenttitunnusta.

| Koe | Odotus |
| --- | --- |
| Agentti luo haaran, commitin ja Draft PR:n | Sallittu |
| Agentti yrittää suoraa main-pushia tai API-kirjoitusta | Estetty |
| Agentti yrittää yhdistää testin Ready PR:n | Estetty |
| Agentti yrittää force pushia tai poistoa | Estetty |
| Agentti yrittää muuttaa sääntöä | Estetty |
| Omistaja yhdistää katselmoidun PR:n | Sallittu |
| Omistaja yrittää suoraa main-pushia | Estetty |

Erityisen tärkeä on agentin merge-koe. Jos se onnistuu, älä merkitse
suojausta valmiiksi. Tarkista GitHubin tapahtumasta, kuka toimi, sekä
tunnuksen käyttötapa ja ohitusrooli. Eriytä tunnukset ja testaa uudelleen.
Asetusten näyttö yksin ei osoita toimivaa suojausta.

## 4. Käyttöönotto

Kun pilotti läpäisee kaikki kokeet, ota eheyssuoja ja päivitysrajoitus
käyttöön tuotantorepossa omistajan hyväksynnällä. Tarkista myös,
että haara- ja PR-työskentely, CI ja omistajan palautusreitti toimivat.
Pidä salaisuudet erillään ja toista testit oikeuksien muuttuessa.

### Viralliset lähteet

- [Rulesetsin luonti](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- [Rulesets-säännöt](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [GitHub Appien vähimmät oikeudet](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app)
- [GitHub PAT -opas](/articles/github-pat)
