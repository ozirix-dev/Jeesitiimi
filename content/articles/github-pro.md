---
title: "GitHub Pro – mitä saat Free-tilaukseen verrattuna?"
excerpt: "Laaja käytännön vertailu henkilötilin GitHub Free- ja Pro-tilauksista: yksityisten repojen suojaus, katselmointi, CI, Wiki, Pages, pilvikehitys ja kustannukset."
slug: github-pro
publishedAt: "2027-01-02"
status: published
author: Jeesitiimi
# ChatGPT · GitHub-yhteys · github-pro-guide-20270102 · toteuttaja
tags: [GitHub, Security]
---

## GitHub Pro

GitHub Free riittää jo varsin pitkälle. Saat sillä tallentaa projektejasi GitHubiin, käyttää Git-versionhallintaa, perustaa yksityisiä ja julkisia repoja sekä tehdä yhteistyötä. GitHub Pro on henkilökohtaisen tilin maksullinen laajennus, jonka suurin käytännön hyöty on yksityisen lähdekoodin hallinta.

**Tärkein ero ei ole tekoäly eikä repojen lukumäärä.** Pro tuo yksityiseen repoon sellaisia suojaus- ja katselmointiominaisuuksia, joita julkisessa repossa voi käyttää jo Free-tilauksella. Lisäksi joidenkin käyttöperusteisesti laskutettavien palvelujen kiintiöt kasvavat.

Ominaisuudet ja käyttökiintiöt tarkistettu 2.1.2027 GitHubin omista ohjeista. Hinnat, käyttöliittymät ja palvelurajat voivat muuttua. Vertailu koskee henkilötilillä omistettuja repoja, ei organisaation repoja.

## Free ja Pro rinnakkain

| Ominaisuus | GitHub Free | GitHub Pro |
| --- | --- | --- |
| Julkiset ja yksityiset repot | Rajaton määrä | Rajaton määrä |
| Yhteistyökumppanit | Rajaton määrä | Rajaton määrä |
| Git, haarat, commitit, Issues, tavalliset PR:t | Kyllä | Kyllä |
| Suojatut haarat ja branch/tag rulesets | Julkisiin repoihin | Myös yksityisiin |
| Pakolliset PR-hyväksynnät ja status checks | Julkisiin repoihin | Myös yksityisiin |
| Usean katselmoijan pyytäminen ja CODEOWNERS | Julkisiin repoihin | Myös yksityisiin |
| Repon Wiki ja GitHub Pages | Julkisiin repoihin | Myös yksityisestä reposta |
| Automaattiset linkkiviittaukset ja laajemmat repoanalyysit | Rajoitetusti, laajemmin julkisissa | Myös yksityisiin |
| Deployment environments ja environment secrets | Julkisiin | Myös yksityisiin |
| Yksityisen ympäristön pakollinen deployment-hyväksyntä tai odotusaika | Ei | Ei, Pro ei riitä |
| Dependabot-haavoittuvuushälytykset | Kyllä | Kyllä |
| Copilotin maksullinen tilaus | Erikseen | Erikseen |
| Tuki | Yhteisö | Myös GitHubin sähköpostituki |

GitHubin [tilausten ominaisuusluettelo](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) ja [deployment-ympäristöjen ohje](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments) erittelevät saatavuuden. Wiki tarkoittaa GitHubin omaa repo-wikiä; Markdown-tiedostoista oman dokumentaatiosivuston rakentaminen ei vaadi Prota.

## 1. Yksityisten repojen suojaus

Yksityinen repo rajaa, kuka pääsee lukemaan sen sisältöä. Se ei yksin rajoita kirjoitusoikeuden saaneen henkilön tai agentin työtapaa. Prolla voit ottaa käyttöön esimerkiksi seuraavat säännöt:

- Muutokset viedään main-haaraan PR:n kautta, eivät suoraan.
- Vaaditut testit läpäistään ennen yhdistämistä.
- Sovitut katselmoijat hyväksyvät revision, ja uusi muutos voi mitätöidä aiemman hyväksynnän.
- Päähaaran pakkopäivitys ja poisto estetään.
- Omistajan ja agentin yhdistämisoikeudet erotetaan toisistaan erillisillä identiteeteillä ja säännöstöillä.

Ruleset on sääntökokoelma, joka kohdistetaan valittuihin haaroihin tai tageihin. Useampi sääntökokoelma voi vaikuttaa samaan haaraan. Ohitusoikeuden antaminen on merkittävä turvallisuuspäätös. Se ei ole vain mukavuusasetus. Älä anna agentille omistajan tunnusta ja oleta, että GitHub pystyy erottamaan teidät.

Tutustu [käytännön main-suojausohjeeseen](/articles/github-main-branch-protection) ja GitHubin [rulesets-dokumentaatioon](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets). Pro ei sisällä kaikkia organisaation tai Enterprisen sääntötyyppejä. Esimerkiksi koko push-liikennettä koskevat erityiset file path -rajoitukset ovat eri ominaisuus kuin haarasäännöt.

## 2. Katselmointi ja pitkäikäiset luonnokset

Katselmointi tarkoittaa muutoksen sisällön tarkistamista. Vihreä CI ei yksin todista, että vaatimus täyttyy. CODEOWNERS-tiedostolla voit nimetä tiettyjen hakemistojen asiantuntijat. Pakollinen hyväksyntä täytyy ottaa käyttöön erikseen säännöissä. Yksin työskentelevän omistajan kannattaa suunnitella hyväksyntäketju niin, ettei se vaadi mahdotonta omaa hyväksyntää.

PR voi myös toimia pitkäikäisenä suunnittelu- tai tutkimusketjuna, jonka ei ole tarkoitus päätyä mainiin. Tällainen käyttötapa on projektin oma sopimus, ei erillinen GitHub-tuote.

- Pidä jatkuva luonnos **Draft**-tilassa, jos ominaisuus on käytettävissä repossa. GitHub estää yhdistämisen tässä tilassa.
- Lisää otsikkoon näkyvä merkintä **🔒 NEVER MERGE** ja tarvittaessa oma tunniste, kuten data-pr.
- Älä muuta luonnosta Ready-tilaan tai aktivoi auto-mergeä. Otsikko ja label yksin eivät estä yhdistämistä.
- Siirrä hyväksytty aineisto tavalliseen, erilliseen työhaaraan ja PR:ään. Tarkista siellä versio, testit ja julkaisuvaltuus.
- Jos Draft ei ole käytettävissä, käytä esimerkiksi Issuea suunnittelupäiväkirjana sen sijaan, että jätät jatkuvan yhdistämiskelpoisen PR:n auki.

[GitHubin Draft-ohje](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/changing-the-stage-of-a-pull-request) kertoo, miten Draft ja Ready eroavat. Draft ei estä haaran päivittämistä, PR:n sulkemista, automaatioita tai käyttöoikeuden saaneen käyttäjän tekemää tilanvaihtoa. Se ei ole muuttumaton arkisto tai pääsynhallinnan korvike.

## 3. Actions, Codespaces, Packages ja suuret tiedostot

Nämä luvut ovat tilaukseen sisältyviä käyttömääriä, eivät lupaus rajattomasta käytöstä. Lähde: [GitHubin käyttökiintiöt](https://docs.github.com/en/billing/reference/product-usage-included).

| Käyttömäärä | Free | Pro | Muutos |
| --- | --- | --- | --- |
| Actions ja siihen oikeutettu pilvilaskenta / laskutusjakso | 12 USD | 18 USD | +50 % |
| Actions-artefaktit | 500 MB | 1 GB | Noin 2× |
| Actions-välimuisti / repo | 10 GB | 10 GB | Sama |
| Codespaces / kk | 120 ydintuntia | 180 ydintuntia | +50 % |
| Codespaces-tallennus / kk | 15 GB-kk | 20 GB-kk | +33 % |
| Packages-tallennus | 500 MB | 2 GB | Noin 4× |
| Packages-siirrot / kk | 1 GB | 10 GB | 10× |
| Git LFS -tallennus / kk | 10 GB | 10 GB | Sama |
| Git LFS -siirrot / kk | 10 GB | 10 GB | Sama |

**Actions** on automaatiopalvelu. Testit, koonnit ja julkaisut voivat käyttää samaa palvelua, mutta ne eivät ole sama toimenpide. Tavalliset GitHubin ajokoneet julkisille repoille eivät kuluta tätä laskentakiintiötä. Myös itse ylläpidetty ajokone voi olla GitHubin kannalta maksuton, mutta sen laitteisto, sähkö, ylläpito ja turvallisuus maksavat. Suuremmat GitHub-ajokoneet voivat olla maksullisia myös julkisille repoille.

Jos olet nähnyt aiemmassa ohjeessa 2 000 tai 3 000 Actions-minuuttia, älä käytä lukua yleisenä nykyrajana. Nykyisen [Actions-laskutusohjeen](https://docs.github.com/en/billing/concepts/product-billing/github-actions) mukaan oikeutettu laskenta kuluttaa rahamääräistä yhteiskiintiötä. Standardin Linux-ajokoneen esimerkkihinnalla 0,006 USD/min koko kiintiö vastaisi noin 2 000 tai 3 000 minuuttia. Windows, macOS, samanaikaiset työt ja muu kiintiöön laskettava palvelukäyttö muuttavat todellista määrää.

**Codespaces** on selaimesta tai editorista käytettävä kehityskone pilvessä. Ydintunti ei ole sama kuin seinäkellon tunti: kahden ytimen koneella 120 ydintuntia vastaa 60 tuntia ja 180 vastaa 90 tuntia. Pysäytä tarpeeton ympäristö. Tallennusta voi kertyä pysäytetystäkin ympäristöstä.

**Packages** on ohjelmistopakettien ja konttikuvien jakeluun. Julkisten pakettien käyttö on maksutonta GitHubin [Packages-laskutusohjeen](https://docs.github.com/en/billing/concepts/product-billing/github-packages) mukaan. Yksityiset paketit kuluttavat kiintiöitä. Actions-artefaktien ja Packages-tallennuksen kiintiöt liittyvät toisiinsa. Älä laske niitä automaattisesti yhteen erillisiksi ilmaistiloiksi.

**Git LFS** on suurten binaaritiedostojen versionhallinnan apuväline, ei yleinen varmuuskopiojärjestelmä. Free ja Pro saavat tässä vertailussa saman määrän tallennusta ja tiedonsiirtoa.

## 4. Wiki, Pages ja projektin näkymät

Prolla yksityinen repo voi hyödyntää GitHub Wikiä. Se sopii esimerkiksi sisäisille käyttöohjeille ja projektin päätöksille. Jos tarvitset oman haun, käännökset, sivuston ulkoasun ja hallitun julkaisuprosessin, versionhallittu Markdown-sivusto voi olla parempi valinta kuin GitHub Wiki. Molemmissa tapauksissa tarkista, kenellä on luku- ja kirjoitusoikeus.

GitHub Pages voi julkaista staattisen sivuston myös yksityisessä repossa olevasta lähdekoodista. **Yksityinen repo ei kuitenkaan tee Pages-sivustosta yksityistä.** Pääsyrajoitettu Pages-julkaisu edellyttää Enterprise Cloud -organisaatiota. Tarkista [Pages-ohje](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) ennen julkaisemista, älä vie asiakas- tai salassa pidettävää tietoa julkiseen sivustoon.

Repo Insights auttaa ymmärtämään committeja, osallistujia ja projektin liikennettä. Pro antaa yksityiselle repolle laajemmat näkymät. Osa kaavioista on rajattu alle 10 000 commitin repoihin. Liikennetieto ei silti kerro kaikkea käyttäjistä, työn laadusta tai tuotannon toimivuudesta.

## 5. Tietoturva ja tekoäly: mitä Pro ei lupaa

Free ja Pro tarjoavat molemmat hyödyllisiä perusturvaominaisuuksia, kuten Dependabot-hälytyksiä ja kaksivaiheisen tunnistautumisen. Monet koodi- ja salaisuusskannauksen ominaisuudet ovat julkisille repoille käytettävissä ilman erillistä maksua. Yksityisen koodin GitHub Code Security ja Secret Protection ovat erillisiä organisaatiotuotteita, eivät henkilötilin Pron mukana kokonaisuudessaan avautuvia palveluita. Katso [turvaominaisuudet](https://docs.github.com/en/code-security/getting-started/github-security-features).

GitHub Pro ei ole GitHub Copilot Pro. Copilotilla on omat Free-, Pro-, Pro+-, Max-, Business- ja Enterprise-vaihtoehtonsa ja omat käyttö- ja laskutusehtonsa. Tarkista [Copilotin tilaukset](https://docs.github.com/en/copilot/get-started/plans) ennen AI-palvelun hankkimista. Pro ei muuta paikallisen koneen muistia, nopeuta automaattisesti agenteilla tehtävää työtä eikä tee mallin tuloksesta virheetöntä.

Suojaa tunnukset, käytä rajattuja sovellus- ja API-oikeuksia, tarkista tilin palautusasetukset ja ylläpidä erillisiä varmuuskopioita kummallakin tilauksella.

## 6. Hinta ja kustannusten hallinta

GitHubin julkaistu henkilötilin Pro-perushinta on ollut 4 USD/kk (48 USD vuodessa tällä kuukausihinnalla). [GitHubin hintamuutosilmoitus](https://docs.github.com/en/get-started/learning-about-github/faq-about-changes-to-githubs-plans) dokumentoi hinnan. Kirjautumista vaativa ostosivu on lopullinen lähde nykyiselle tilikohtaiselle hinnalle ja laskutuskaudelle. Tarkista verot, mahdollinen valuuttamuunnos ja alennukset ennen tilausta. Free ei edellytä kuukausimaksua, mutta myös Free-tilillä voi syntyä käyttöperusteisia maksuja.

Yksinkertainen vertailulaskelma: jos Pro maksaa 4 USD/kk ja käytät jo 18 USD:n edestä oikeutettua laskentaa, jonka Free kattaisi vain 12 USD:iin asti, Pro kattaisi 6 USD lisää. Tällöin esimerkin kokonaiskulu olisi 2 USD pienempi. Jos käytät vain 5 USD:n edestä laskentaa tai ajat julkisen repon tavallisilla ajokoneilla, suuremmasta kiintiöstä ei itsessään synny säästöä. Suojausominaisuuksilla voi silti olla arvoa.

- Avaa [Billing & Licensing](https://github.com/settings/billing) ja tutki, mihin tuotteisiin rahaa kuluu.
- Aseta tuotteittain lisäkulubudjetit ja kytke kulutuksen pysäytys päälle, kun toiminto on tarjolla. Pelkkä hälytys ei rajoita kulutusta.
- Seuraa käytön hälytyksiä ja laskutusjakson kulutusta. Huomioi myös tallennetut artefaktit ja pysäytettyjen Codespaces-ympäristöjen tallennus.
- Raja/kiintiö koskee laskutuksesta vastaavaa tiliä, ei uutta ilmaista kiintiötä jokaista repoa kohti.
- Tutki tarve kuukauden tai kahden kuluttua ja tarkista, mitkä työkalut todella tulivat käyttöön.

[GitHubin budjettiohje](https://docs.github.com/en/billing/how-tos/set-up-budgets) kuvaa kulutuksen valvontaa. Tallennuksen poistaminen estää tulevaa kertymää, mutta aiemmin syntynyt käyttö ei sillä poistu laskulta.

## 7. Kenelle mikäkin tilaus sopii?

| Tilanne | Suositus | Perustelu |
| --- | --- | --- |
| Gitin opettelu, portfolio tai avoimen lähdekoodin projekti | Free | Tarvittavat perustoiminnot ja julkisen repon suojaus ovat jo käytössä. |
| Yksityinen harrasteprojekti ilman yhteisiä käyttöoikeusvaatimuksia | Free ensin | Repoja ei tarvitse ostaa lisää. |
| Useita henkilökohtaisia yksityisiä repoja, agentteja tai yhteistyökumppaneita | Pro | Sääntöjen, katselmoinnin ja yksityisen Wikin hyöty voi olla selvä. |
| Yrityksen yhteisesti omistamat yksityiset repot | Team-arvio | Henkilötilan Pro ei muuta organisaation tilausta. |
| Tarve keskitetylle yrityshallinnalle, yksityiselle Pages-julkaisulle tai kehittyneille hallintaporteille | Enterprise Cloud -arvio | Tarkista tarvittavat ominaisuudet ja lisenssit erikseen. |

Team ei ole pelkkä usean käyttäjän Pro, vaan organisaation tilaus, jonka käyttäjä- ja hallintatarpeet arvioidaan erikseen. Organisaatiotileillä on omat käyttörajoituksensa. Niille ei esimerkiksi sisälly henkilötilin Codespaces-kiintiötä. Vertaa [GitHubin tilauksia ja hinnoittelua](https://github.com/pricing).

## 8. Aloita Pro turvallisesti

Jos tarvitset Prota, avaa oman henkilötilisi asetusten [Billing & Licensing / Licensing -kohta](https://docs.github.com/en/billing/how-tos/manage-plan-and-licenses/upgrade-plan). Tarkista tili, valitse Pro ja tarkista tilauskausi, verot sekä veloitus ennen vahvistamista. Tilauksen ostaminen ei automaattisesti ota käyttöön projektikohtaisia sääntöjä.

1. Valitse ensin yksi erillinen harjoitusrepo, jossa ei ole oikeita salaisuuksia.
2. Ota käyttöön mainin eheystarkistukset ja erota agentin oikeudet omistajan oikeuksista.
3. Tarkista, että tavallinen työhaara toimii ja suora luvaton kirjoitus mainiin estyy.
4. Varmista, että oikeat katselmointi- ja CI-portit toimivat ja pitkään avoimena pidettävä luonnos pysyy luonnoksena.
5. Aseta budjetti ja dokumentoi, miten omistaja voi palauttaa asetukset.
6. Laajenna muihin repoihin vasta, kun pilotti toimii. Tarkista vaikutukset myös ennen Prosta luopumista: esimerkiksi yksityisen repon suojaus voi lakata toimimasta.

**Yhteenveto:** jos työskentelet pääasiassa julkisissa repoissa, Free on usein paras lähtökohta. Jos yksityisten repojen muutosten hallinta on tärkeää, Pro voi olla arvokas jo ennen kuin käytät yhtäkään ylimääräistä laskentatuntia. Se antaa työkaluja turvallisempaan työskentelyyn, mutta vastuu oikeuksien rajaamisesta, katselmoinnista ja julkaisusta säilyy omistajalla.

### Aiheeseen liittyvät oppaat

- [GitHubin main-haaran suojaus ja agenttien oikeudet](/articles/github-main-branch-protection)
- [GitHub PAT -tunnukset](/articles/github-pat)
- [Muutosehdotus wikissä](/wiki/pull-request)
