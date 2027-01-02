---
title: "GitHub – suojaa main-haara ja pidä tekoälyagentit työhaaroissa"
excerpt: "Anna agentin valmistella muutoksia työhaarassa. Rajaa päähaaraan yhdistäminen omistajalle ja kokeile suojausta erillisessä harjoitusrepossa."
slug: github-main-branch-protection
publishedAt: "2027-01-01"
status: published
author: Jeesitiimi
# ChatGPT (pilvi) · main-protection-20270101 · alkuperäinen luonnos
tags: [GitHub, Security]
---

## GitHubin tekninen suojaus

Tekoälyagentti voi tehdä muutoksia, testata ja avata pull requestin (PR).
Voit silti varata muutosten yhdistämisen päähaaraan eli mainiin omistajalle.
Pelkkä agentille annettu ohje ei ole tekninen käyttöoikeusraja.

Säännöstö (ruleset) määrittää, mitä valituille haaroille saa tehdä.
Tarkista [Rulesets-ohjeesta](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
ominaisuuden saatavuus tilauksellasi. Yksityiseen repoon tarvitaan yleensä
GitHub Pro, Team tai Enterprise Cloud.

## 1. Erota omistajan ja agentin tunnukset

GitHub tunnistaa pyynnön lähettäneen käyttäjätilin tai sovelluksen. Jos agentti käyttää omistajan GitHub CLI-, VS Code-, SSH- tai
OAuth-tunnusta, palvelin voi käsitellä toimintoa omistajan toimena.

Pidä omistajan tunnistautuminen erillään agentin suoritusympäristöstä.
Käytä agentille erillistä tiliä ilman ylläpitäjän oikeuksia tai rajattua
GitHub Appin asennustunnusta. Tarvittaessa rajaa kirjoittaminen koodiin ja PR:iin.
Älä anna agentille Administration: write -oikeutta tai suojaussääntöjen
bypass-oikeutta. Älä säilytä omistajan tunnuksia workflow-salaisuuksissa.
Tarkista myös sovellusten pääsy repoihin, OAuth- ja SSH-valtuudet sekä
työnkulkujen ja omien ajokoneiden käytössä olevat tunnukset. Varmista,
ettei agentin muuttama työnkulku voi käyttää omistajan oikeuksia.

## 2. Luo kaksi säännöstöä harjoitusrepossa

Luo ensin yksityinen testirepo, joka sisältää vain kuvitteellista aineistoa.
Varmista, että harjoitusrepossa on main-haara ja omistaja pääsee muuttamaan
asetuksia omalla tilillään. Tallenna lähtöasetukset palautusta varten.

1. Avaa repon **Settings** ja etsi **Rulesets**. Valitse **New ruleset → New branch ruleset**.
2. Anna säännöstölle nimi. Valitse **Target branches → Add a target**. Kohdista sääntö täsmälleen haaraan `main`. Käytä oletushaaran valintaa vain, jos se todella on main.
3. Tee taulukon ensimmäinen säännöstö ja tallenna se. Toista vaiheet toiselle säännöstölle. Tarkista molemmista **Active** ja kohdehaara.

| Säännöstö | Valinnat |
| --- | --- |
| Main-integrity | Active, Require a pull request before merging, Block force pushes, Restrict deletions. Jätä Bypass list tyhjäksi. |
| Owner-only-merge | Active, Restrict updates. Lisää ohituslistalle vain Repository admin ja valitse For pull requests only. |

**Miksi kaksi säännöstöä?** Ohitusoikeus koskee koko säännöstöä. Ylläpitäjä
saa ohittaa päivitysrajoituksen PR:n kautta. Ensimmäinen säännöstö pitää
PR-vaatimuksen ja muut tarkistukset voimassa myös ylläpitäjälle.

**Repository admin koskee kaikkia repon ylläpitäjiä.** Jos heitä on kaksi,
molemmat voivat yhdistää muutoksia. Yhden omistajan tavoite täyttyy vain,
jos ohitusoikeus on yksin hänellä eikä muilla ole mahdollisuutta muuttaa
sääntöjä tai käyttää hänen tunnuksiaan. Jos rajausta ei voi toteuttaa,
keskeytä käyttöönotto. Poista automaattinen yhdistäminen käytöstä,
jos vain omistaja saa käynnistää yhdistämisen.

Valitse ensimmäisessä säännöstössä tarvittavat hyväksynnät, vanhojen
hyväksyntöjen mitätöinti, keskustelujen ratkaisu ja testit, jotka
automaattisen tarkistuksen (CI) pitää läpäistä.
Älä vaadi olematonta tarkistusta tai sellaista hyväksyntää, jota
yksinomistajan PR:lle ei voi antaa. Testaa ennen tuotantoon siirtymistä.

## 3. Varmista todellisilla identiteeteillä

Kokeile vain erillisessä harjoitusrepossa ja siihen rajatuilla tunnuksilla.
Tee jokaiselle agentille oma tarkistus. Varmista ensin, että sama tunnus
voi kirjoittaa työhaaraan. Muuten kirjoituksen estyminen voi johtua
puuttuvasta perusoikeudesta. Käytä yhdistämiskokeessa avointa PR:ää, joka
on valmis tarkastettavaksi ja läpäisee kaikki muut ehdot. Tarkista, että
mahdollinen esto johtuu juuri kohdehaaran säännöstä.

| Koe | Odotus |
| --- | --- |
| Agentti luo haaran, commitin ja Draft PR:n | Sallittu |
| Agentti yrittää suoraa main-pushia tai API-kirjoitusta | Estetty |
| Agentti yrittää yhdistää testin Ready PR:n | Estetty |
| Pakkopäivitys ja mainin poisto sääntöjen mukaan | Estetty |
| Agentin oikeus muuttaa sääntöä | Estetty |
| Omistaja yhdistää katselmoidun PR:n | Sallittu |
| Omistaja yrittää suoraa main-pushia | Estetty |

Kirjaa tunnuksen rooli, testattu versio, odotus, tulos ja eston syy.
Tarkista poisto- ja hallintarajat asetuksista tekemättä tuhoavia kokeita.
Erityisen tärkeä on agentin yhdistämiskoe. Jos se onnistuu, älä merkitse
suojausta valmiiksi. Tarkista GitHubin tapahtumasta, kuka toimi, sekä
tunnuksen käyttötapa ja ohitusrooli. Eriytä tunnukset ja testaa uudelleen.
Asetusten näyttö yksin ei osoita toimivaa suojausta.

## 4. Käyttöönotto

Kun pilotti läpäisee kaikki kokeet, ota eheyssuoja ja päivitysrajoitus
käyttöön tuotantorepossa omistajan hyväksynnällä. Tarkista myös,
että haara- ja PR-työskentely, CI ja omistajan palautusreitti toimivat.
Pidä salaisuudet erillään ja toista testit oikeuksien muuttuessa.

## 5. Jatkuva luonnos – 🔒 NEVER MERGE

Jos PR toimii tutkimus-, suunnittelu- tai päätöspäiväkirjana, eikä sitä ole tarkoitus yhdistää koskaan, tee siitä pysyvä luonnos.

1. Valitse PR:lle **Draft** (tai olemassa olevalle PR:lle **Convert to draft**). GitHub ei salli Draft PR:n yhdistämistä.
2. Lisää otsikon alkuun **🔒 NEVER MERGE**. Lisää halutessasi oma label, esimerkiksi data-pr. Ne ovat varoituksia, eivät teknisiä estoja.
3. Pidä luonnos Draft-tilassa, älä siirrä sitä Ready-tilaan tai ota auto-mergeä käyttöön.
4. Vie erikseen hyväksytty sisältö uuteen normaaliin PR:ään. Sulje vanha luonnos tarvittaessa yhdistämättä.
5. Jos Draft ei ole saatavilla, käytä Issuea jatkuvana muistiona.

GitHub sallii oikeutetun käyttäjän tai sovelluksen muuttaa luonnoksen tilaa. Siksi Draft ei yksin takaa peruuttamatonta estoa. Ylläpitäjä voi myös muuttaa suojaussääntöjä. Jos haluat tiukemman eston, kokeile harjoitusrepossa omaa, erillistä PR:n kohdehaaraa, johon kohdistat Active-säännön **Restrict updates** ilman ohitusoikeuksia. Älä käytä tässä tarkoituksessa mainia tai luonnoksen lähdehaaraa. Sääntö estää myös muut kirjoitukset kohdehaaraan, eikä estä PR:n uudelleenkohdistamista. Testaa esto ja tarkista muuttunut vertailu ennen käyttöönottoa; tämäkään ei ole ylläpitäjälle muuttumaton suoja.

Katso [Draft- ja Ready-tilojen ohje](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/changing-the-stage-of-a-pull-request).

## 6. GitHub Pro

Henkilötilin Pro avaa yksityisiin repoihin muun muassa haarasuojaukset, pakolliset katselmoinnit, Wikin ja laajempia näkymiä. Se ei ole Copilot-tilaus. Julkisen repon haarasäännöstöihin Free riittää.

[GitHub Free ja Pro – laaja ominaisuus- ja kustannusvertailu](/articles/github-pro) käsittelee myös Actionsia, Codespacesia, Packagesia ja Pagesia sekä käytännön esimerkkejä siitä, kenelle maksullinen tilaus kannattaa.

### Lähteet ja lisäohjeet

- [Rulesetsin luonti](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- [Rulesets-säännöt](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [GitHub Appien vähimmät oikeudet](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app)
- [Työnkulkujen turvallisuus](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub PAT -opas](/articles/github-pat)
