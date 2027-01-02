# Jeesitiimi

[Jeesitiimi](https://jeesitiimi.com/) tarjoaa maksuttomia tietotekniikan oppaita, wikin ja 22 itsenäistä kurssia suomeksi ja englanniksi. Sivusto kootaan tämän repon sisällöstä staattiseksi HTML:ksi. Selain täydentää sivuja haulla, kuuntelulla ja valinnaisella edistymisen tallennuksella.

| Kieli | Kurssit | Oppaat | Wiki | Haku |
| --- | --- | --- | --- | --- |
| Suomi | [Kurssit](https://jeesitiimi.com/kurssit) | [Oppaat](https://jeesitiimi.com/articles) | [Wiki](https://jeesitiimi.com/wiki) | [Haku](https://jeesitiimi.com/search) |
| English | [Courses](https://jeesitiimi.com/en/courses) | [Guides](https://jeesitiimi.com/en/guides) | [Wiki](https://jeesitiimi.com/en/wiki) | [Search](https://jeesitiimi.com/en/search) |

## Kurssit ja harjoittelu

| Kurssi | Harjoitus | Tarvittava ympäristö |
| --- | --- | --- |
| Oma verkkosivu Windowsissa | Sivun muokkaaminen ja versionhallinta | Windows, VS Code ja Git |
| Verkkosivu julki | Sivun julkaisu ja päivitys | Git, GitHub- ja Cloudflare-tilit ja lupa julkaista |
| Git tiimissä | Kaksi haaraa, yhdistämisristiriita ja tarkistettava luovutus | Paikallinen Git, PowerShell ja uusi tyhjä kansio |
| GitHub-katselmointi | Vaatimukset, rivipalaute, uusi versio ja hyväksymispäätös | Selain ja kuvitteelliset muutosehdotukset |
| HTML, CSS ja saavutettavuus | Kolmen reitin sivu, näppäimistö ja suurennus | Brave ja tekstieditori |
| JavaScript ja TypeScript | Syötteen tarkistus, tulostyyppi ja rajatapaukset | Node.js, tsc ja Brave |
| PowerShell ja Linux | Sama raportti kahdessa ympäristössä | PowerShell, Bash ja awk |
| DNS ja Cloudflare | Nimen vaihto ja häiriön paikannus lokista | Selain, kuvitteellinen verkkotunnus |
| Testaus ja automaattiset julkaisut | Virheen havaitseminen ja julkaisupäätös | Node.js 22+, PowerShell, paikallinen simulaatio |
| Palvelut ja tietokannat | Viimeisen paikan varaus ja palautuskoe | Python 3.11–3.14 ja sqlite3 |
| Ammattilaistason lopputyö | Virheiden toisto, korjaus ja luovutus | Paikallinen Git, tekstieditori ja Brave |
| Saavutettava lähtötaulu | Jaettava porttivalinta, selaushistoria ja tyhjä näkymä | Brave, JavaScript ja editori |
| Windowsin julkaisukansion tarkistus | Kahden kansion vertailu ja paluukoodit | Windows ja PowerShell 7 |
| Varauslokin käsittely Pythonilla | Uusinnat, peruutukset ja paikkojen säilyminen | Python 3.11+ |
| Cloudflare Pagesin osoitemuutto | Kirjanmerkit, ohjausketjut ja silmukat | Node.js 22+, paikallinen aineisto |
| Vuorotaulu kahdelle käyttäjälle | Vanhentuneen muutoksen torjunta ja käsin vahvistettu päivitys | Python 3.11+, Git, Brave |
| Varustelainaamon verkkopalvelu | Kahden saldon ja lainarivin yhteinen tietokantatapahtuma | Python 3.11+, Git, Brave |
| Linux ja Docker käytännössä | Käyttäjä, porttiohjaus, terveystarkistus ja lokit | PowerShell, Docker Compose ja paikallinen Linux-konttiympäristö |
| CI/CD ja julkaisupäätös | 12 perustestiä ja kaksi omaa julkaisupäätöstä | PowerShell ja Node.js 22+ |
| Lokit, varmuuskopiot ja palautus | Palautuspiste, yksilöivät tapahtumat ja avaamispäätös | PowerShell ja Python 3.11+ |
| Tekoälyn käyttö ja promptaus | Kipinän digipäivän viestintä, lähteet ja laskelmat | Selain tai tuloste, laskin |
| ChatGPT ja Codex käytännössä | Pajavalitsimen korjaus ja kaksi laajennusta | Python 3.11+, tekstieditori, tekoälytyökalut valinnaisia |

Kaikissa kursseissa on kuusi jaksoa kummallakin kielellä. Jatkokurssien aiemmat taidot voi hankkia myös muualla. Esimerkkien reittitiedot, tarkistustulokset ja katselmointitunnisteet ovat harjoitusaineistoa. Selaimessa tehdyt kokeilut eivät muokkaa paikallista repoa eivätkä lähetä vastauksia GitHubiin. Ilman JavaScriptiä ratkaisuja voi verrata mallivastauksiin.

## Tekoäly käytännössä

Avaa `/kurssit#ai` tai `/en/courses#ai`. Voit valita kumman tahansa kurssin. Yhteensä 96 tuntia sisältää 48 työpajaa, 96 osatehtävää ja kaksi lopputyötä. Maksullinen palvelu ei ole harjoitusten edellytys. Kirjaa todellinen työkalun käyttö erilleen simulaatiosta.

Lataa kurssin ZIP, pura se uuteen kansioon ja lue `README.md`. ChatGPT ja Codex -kurssilla siirry puretun paketin `project`-kansioon ja aja `python -B -m unittest -v`. Alussa 9 testiä 12:sta epäonnistuu tarkoituksella. Perusratkaisun voi ladata viimeisessä jaksossa. Avaa kummankin lopputyön muutoskortti ensimmäisen version jälkeen. Opettajan aineisto on erillään oppijan latauksista.

Aineiston lähteet ovat kansiossa `content/ai`. Päivitä rajatut ZIP-paketit komennolla `python scripts/ai-kits.py` ja vertaa tulosta komennolla `python scripts/ai-kits.py --check`. Aja lisäksi `python scripts/check-ai.py`. Se tarkistaa puretut kieliparit, lähtövirheet sekä perus- ja lopputyömallit erillisissä tilapäiskansioissa. Oppijan latauksiin ei sisälly `teacher`-kansion ratkaisuja.

## Projektikurssien käyttö

Avaa `/kurssit#projects` tai `/en/courses#projects`. Lataa yksi aloitustiedosto ja tee muutokset omaan kopioon. Alussa mukana oleva testi epäonnistuu tarkoituksella. Tarkista tiedoston sisältö ennen suorittamista. Viimeisen jakson malliratkaisu kattaa perusvaatimuksen. Näyttö muuttaa vaatimusta ja vaatii uuden kokeen.

| Aloitustiedosto | Koe | Mallin odotus |
| --- | --- | --- |
| departures.html | Avaa Bravessa ja paina Run checks | PASS. Tarkista vielä suora osoite, kohdistus ja selaushistoria. |
| audit.ps1 | `pwsh -NoProfile -File ./audit.ps1 -SelfTest` | PASS. Testaa erikseen kansiot, piilotetut tiedostot sekä koodit 0, 1 ja 2. |
| ledger.py | `python ledger.py` | Vapaana nolla, aktiivisena vain e ja lopuksi PASS. |
| routes.mjs | `node routes.mjs --test` | PASS. Alkuperäisen aineiston tarkistus palauttaa 1 ja `--fixed` palauttaa 0. |

Käytä mallia ajaessasi tiedostonimen edessä `model-`-etuliitettä. Luovutuspohja muodostuu selaimessa arviointilistan valinnoista. Lataus on vapaaehtoinen. Täytä omat havainnot erikseen. Ilman JavaScriptiä käytettävissä ovat edelleen tehtävät, arviointikohdat, lähdetiedostot ja malliratkaisut.

## Työelämäprojektit

Avaa `/kurssit#workplace` tai `/en/courses#workplace`. Kumpikin projekti toimii yhdellä ladatulla Python-tiedostolla. Lue tiedosto ensin. Käytä vain kuvitteellista aineistoa. Tarvitset harjoitusta varten tyhjän paikallisen kansion muiden Git-projektien ulkopuolelta.

- Aja `python shifts.py --test` tai `python loans.py --test`. Aloitusversio pysähtyy kohtaan Input contract. Tiedostojen `model-shifts.py` ja `model-loans.py` pitää läpäistä vastaavat kokeet.
- Käynnistä ladattu ohjelma ilman valitsimia. Avaa sen tulostama paikallinen osoite Bravessa. Vaihda kieltä toisessa välilehdessä ennen ensimmäistä tallennusta. Pysäytä palvelu näppäimillä Ctrl+C. Se käyttää satunnaista porttia osoitteessa 127.0.0.1 ja muistissa olevaa SQLite-kantaa. Se ei sisällä käyttäjätunnistusta eikä pysyvää tallennusta.
- `--package` edellyttää, että harjoitustiedosto on tallennettu oman harjoitusrepon juureen ja komento ajetaan siinä kansiossa. Komento tarkistaa sovelluksen rajapinnan ja vertaa yhden tiedoston Git-arkistoa testattuun lähteeseen. Se ei tarkista käyttöliittymää tai muiden tiedostojen muutoksia. Testaa purettu kopio myös selaimessa.
- Koonti yhdistää kurssikohtaisen alun ja yhteisen `content/exercises/workshop.py.txt`-loppuosan. Kurssin `runtime` nimeää loppuosan. Muokkaa lähteitä, älä generoitua sisältöä. Yhteisen osan muuttuessa testaa kummankin kurssin aloitus- ja mallitiedostot uudelleen.

## Palveluiden ylläpito

Avaa `/kurssit#maintenance` tai `/en/courses#maintenance`. Lue kukin ladattu tiedosto ja käytä omaa harjoituskansiota. Mallit ladataan viimeiseltä oppitunnilta. Käytä mallia kokeillessasi sen latausnimeä tai tallenna se eri kansioon aloitustiedoston nimellä.

- `service.yaml` sisältää kolme korjattavaa kohtaa. Myös aloitusversio läpäisee Compose-määritysten tarkastuksen. Tee korjaukset ennen käynnistystä. Käytä vain omaa paikallista harjoitusympäristöä, vapaata projektinimeä ja vapaita portteja. Pysäytä oma kontti lopuksi. Tarkista komennolla `docker compose -p jtstation7 -f service.yaml ps -a`, että tulos on `Exited (0)`. Käytä kokeen aikana valitsemaasi projektinimeä.
- `node pipeline.mjs --test` läpäisee aluksi yhden testin kahdestatoista. Mallin pitää läpäistä kaikki 12 ja oman jatkotehtävän kaikki 14. Simulaatio ei ota yhteyttä julkaisupalveluun.
- `python restore.py --test` paljastaa aluksi kolme virhettä. Malli läpäisee viisi testiä. Vajaan tapahtumalokin pitää pysäyttää palautus. Ohjelma käyttää vain muistissa olevia SQLite-kantoja.
- Ylläpitäjän komento `npm run test:operations` tarkistaa yllä mainitut aineistot, lisätapaukset, pysäytyspyynnön käsittelyn ja terveystarkistuksen simuloidulla vastauksella. Se tarvitsee Node.js:n, Pythonin ja Docker Compose -komentorivityökalun. Oikean kontin käynnistys, käyttäjä, verkkoyhteys ja pysäytys tarkistetaan erikseen.

## Paikallinen käyttö

Käytä Node.js:n versiota 22.12 tai uudempaa. Aja repon juuressa seuraavat komennot.

```powershell
npm ci
npm test
npm run build
npm run preview -- --host 127.0.0.1
```

Avaa esikatselun ilmoittama paikallinen osoite Bravessa. Suomenkielinen etusivu on juuressa ja englanninkielinen osoitteessa `/en/`. Lopeta esikatselu näppäimillä Ctrl+C. Kehitystilassa `npm run dev` piirtää sivut selaimessa. Arvioi julkaistava HTML aina koonnista. Käynnistä kehitystila uudestaan Markdown-muutosten jälkeen.

### Yhden tiedoston versio

Suorita tarkistetun `npm run build` -koonnin jälkeen seuraavat komennot. Valitse uusi tiedostonimi sivuston jakelukansion ulkopuolelta. Aiemman tiedoston päälle ei kirjoiteta.

```powershell
npm run offline -- ../Jeesitiimi-FI-EN.html
npm run test:offline -- ../Jeesitiimi-FI-EN.html
```

Avaa HTML-tiedosto Bravessa. Tiedostoon sisältyvät molemmat kielet, kuvat, haku, tehtävät, arviointipohjat ja lataukset. Paikallinen versio tarvitsee JavaScriptin. Etenemisen tallennus riippuu selaimen paikallisten tiedostojen asetuksista eikä siirry automaattisesti verkko- ja tiedostoversion välillä. Ulkoiset lähteet, mahdollinen verkkopuheääni ja erikseen ladattavat työkalut voivat tarvita verkkoa. Verkkopalveluun kuuluu vain `dist`-kansion sisältö.

### Paikallinen selaintesti

Aja Windowsissa `npm run build` ja `npm run test:brave`. Varmista ennen selaintestiä, että Brave löytyy polusta `C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe`, tai määritä `BROWSER_PATH` osoittamaan oman Brave-asennuksesi ohjelmatiedostoon. Testi käyttää erillistä selainistuntoa ja paikallista Vite-esikatselua. Se tarkistaa muun muassa asettelun, saavutettavuussääntöjä, kieliparit, harjoittelun ilman JavaScriptiä ja etenemisen kahdessa välilehdessä. Automaattinen tarkistus kattaa vain osan saavutettavuudesta.

[GitHub Actionsin Verify-työnkulku](.github/workflows/verify.yml) tarkistaa pelkissä dokumentaatiomuutoksissa Markdownin ja ajaa `git diff --check` -tarkistuksen. Sisältömuutoksissa se ajaa myös testit ja koonnin. Työnkulku ajaa lisäksi komennon `npm run test:brave` Chromiumilla, kun muutoksen luokka on `ui`, `targeted` tai `full`. CI-ajossa jäävät pois vuorovaikutteiset oppituntikokeet ja 200 prosentin tekstisuurennuksen tarkistus.

Katselmointikurssin esimerkeistä tarkistetaan oikean linkin valinta näppäimistöllä sekä vanhan suoran osoitteen toiminta. Testissä käytetään vain harjoituksen linkkiä ja otsikkoa erillisellä sivulla, jolla JavaScript on poissa käytöstä. Git-komennot tarkistetaan käsin erillisessä harjoitusrepossa. Testikoodi ei suorita oppitunneille kirjoitettuja komentolohkoja.

### Cloudflare Pagesin paikallinen reittitesti

Kokoa sivusto ensin. Käytä erillisessä päätteessä asennettua Wrangler-työkalua ja vapaata paikallista porttia 18788. Komento käynnistää esikatselun vain omalla koneella.

```powershell
wrangler pages dev dist --ip 127.0.0.1 --port 18788 --show-interactive-dev-session=false
```

Aja toisessa päätteessä repon juuressa `npm run test:pages`. Testi vertaa HTML-tiedostoja ja hakuaineistoja koontiin. Se tarkistaa myös loppukauttaviivat, HTML-päätteet, puuttuvien sivujen ja kuvien HTTP 404 -vastaukset, haun kyselymerkkijonon ja reseptiohjausten kohteet. Testi ei seuraa ulkoisia ohjauksia. Pysäytä oma esikatselu näppäimillä Ctrl+C. Julkaistun verkkotunnuksen toiminta tarkistetaan erikseen.

## Sisällön ylläpito

- Oppaiden lähteet ovat kansiossa `content/articles`. Englanninkielisen oppaan `original` on suomenkielisen oppaan julkaistu slug. Tiedostonimi ei välttämättä vastaa osoitetta.
- Wikin lähteet ovat kansiossa `content/wiki`. Käytä kieliparille samaa tunnistetta, kuten tiedostoissa [ci.fi.md](content/wiki/ci.fi.md) ja [ci.en.md](content/wiki/ci.en.md). Tunniste `id` ja kieli `lang` määräävät tiedostonimen ja osoitteen. Valitse aihealueet `topics` ja sisältötaso `level` tiedostosta [wiki.ts](src/config/wiki.ts). Varmista molemmilla kielillä, että artikkeli löytyy aakkoshakemistosta, aihealueista ja sisältötasoista. Kokeile haussa myös `synonyms`-kentän hakusanoja.
- Kurssijärjestys on tiedostossa `src/config/site.ts`. Oppituntien lähde on `content/lessons/<id>.<kieli>.md`. Säilytä tunnisteet kielten ja otsikkomuutosten yli. Olennaisesti muuttunut harjoitus saa uuden tunnisteen ja uuden tarkistuksen.
- Aseta kurssin `englishReady` arvoon `false`, kun sen englanninkielinen kokonaisuus on kesken. Koonti ohittaa silloin kyseisen kurssin englanninkieliset jaksot. Kun kaikki jaksot on tarkistettu, aseta arvoksi `true` ja tarkista kummankin kielen koonti ja hakutulokset.
- Jokaisen jakson `check` sisältää kysymyksen, kolme vastaus–palauteparia ja oikean vaihtoehdon indeksin 0–2. Järjestys on yhteinen kieliparille. Lisää jakson sanastokytkennät tiedoston `src/content/glossary-data.ts` `concepts`-määritykseen. Julkaisukurssin ladattava sivu syntyy ensimmäisen jakson HTML-esimerkistä. Tarkista tiedosto ennen jakelua.
- Lisää kurssi myös kurssiluettelon aiheeseen tiedostossa `src/features/home/HomePage.tsx`. Jatkokurssien yhteiset lähtötiedostot ovat muodossa `content/exercises/<file>.txt`. Aseta kurssille `file` ilman ylimääräistä .txt-päätettä. Koonti tarkistaa latauslinkit ja selaintesti vertaa tiedostoa näkyvään esimerkkiin. Tarkista harjoituksen toiminta erikseen.
- Projektikurssille annetaan lisäksi `solution` samalla tiedostokäytännöllä. Molemmat kielet jakavat samat lähteet. Koonti hylkää puuttuvan ja aloitusversiota vastaavan mallin. Uusi malli tulee näkyviin vain oman kurssinsa viimeisessä jaksossa.
- Näyttötehtävien arviointikohdat ovat tiedostossa `src/features/articles/Evidence.tsx`. Pisteet kuvaavat oppijan omaa tarkistuslistaa. Valintoja ei tallenneta eikä niillä merkitä oppituntia suoritetuksi.
- Kurssin `nextCourse` ehdottaa jatkoa vain, jos seuraava kurssi on mukana samassa kieliversiossa. Pidä lähtötiedot tiedostossa `src/features/articles/Practice.tsx` ja kurssikuvan nimi muodossa `public/<id>.svg`. Selainharjoitusten näkymä on tiedostossa `src/features/articles/Lab.tsx` ja toiminta tiedostossa `src/lib/labs.ts`.
- Käytä keskeneräisissä oppaissa ja wikiartikkeleissa tilaa `draft`. Koonti sisällyttää vain tilassa `published` olevat sivut. Oppitunneilla koonti vaatii tilan `published` kaikilta mukaan otettavan kieliversion jaksoilta. Merkintä ei itsessään valtuuta tuotantojulkaisua.
- HTML on luotettujen ylläpitäjien kirjoittamaa. Tarkista myös koodiesimerkit, linkit ja tekijätiedot. Julkinen kansio kopioidaan sellaisenaan. Älä sijoita sinne luonnoksia tai yksityistä aineistoa.
- `npm run content:sync` tuottaa sisältöindeksin `src/generated/content.generated.ts`, sivukartan `public/sitemap.xml` ja tiedoston `public/robots.txt`. Osoitteet ja kieliparit muodostetaan tiedostossa `src/lib/catalog.ts`. Älä muokkaa generoituja tiedostoja käsin.
- Uusi rakenne ei lataa vanhaa analytiikka- tai reseptikäyttöliittymää. Vanhat reseptiohjaukset ja laskentatestit säilyvät erillään.

## Ennen julkaisua

Noudata [julkaisun tarkistuslistaa](docs/launch-checklist.md) ja [projektiohjetta](AGENTS.md). [Linear-työnkulku](docs/linear-workflow.md) kuvaa suunnittelun. Aiemman huoltopalvelun työjono ja sisältökartta ovat historiallista taustaa.
