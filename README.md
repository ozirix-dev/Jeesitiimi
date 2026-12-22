# Jeesitiimi

Maksuttomia tietotekniikan oppaita ja neljä itsenäistä kurssia suomeksi ja englanniksi. Sisällön lähde on tämä repo. Julkinen sivusto syntyy staattisena HTML:nä, jota selain täydentää haulla, kuuntelulla ja valinnaisella edistymisen tallennuksella.

## Kurssit ja harjoittelu

| Kurssi | Harjoitus | Tarvittava ympäristö |
| --- | --- | --- |
| Oma verkkosivu Windowsissa | Sivun muokkaaminen ja versionhallinta | Windows, VS Code ja Git |
| Verkkosivu julki | Sivun julkaisu ja päivitys | Git, GitHub- ja Cloudflare-tilit ja lupa julkaista |
| Git tiimissä | Kaksi haaraa, yhdistämisristiriita ja tarkistettava luovutus | Paikallinen Git, PowerShell ja uusi tyhjä kansio |
| GitHub-katselmointi | Vaatimukset, rivipalaute, uusi versio ja hyväksymispäätös | Selain ja kuvitteelliset muutosehdotukset |

Kaikissa kursseissa on kuusi jaksoa kummallakin kielellä. Jatkokurssien aiemmat taidot voi hankkia myös muualla. Esimerkkien reittitiedot, tarkistustulokset ja katselmointitunnisteet ovat harjoitusaineistoa. Selaimessa tehdyt kokeilut eivät muokkaa paikallista repoa eivätkä lähetä vastauksia GitHubiin. Ilman JavaScriptiä ratkaisuja voi verrata mallivastauksiin.

## Paikallinen käyttö

Käytä Node.js:n versiota 22.12 tai uudempaa. Aja repon juuressa seuraavat komennot.

```powershell
npm ci
npm test
npm run build
npm run preview -- --host 127.0.0.1
```

Avaa esikatselun ilmoittama paikallinen osoite Bravessa. Suomenkielinen etusivu on juuressa ja englanninkielinen osoitteessa `/en/`. Lopeta esikatselu näppäimillä Ctrl+C. Kehitystilassa `npm run dev` piirtää sivut selaimessa. Arvioi julkaistava HTML aina koonnista. Käynnistä kehitystila uudestaan Markdown-muutosten jälkeen.

### Paikallinen selaintesti

Aja `npm run build` ja `npm run test:brave` Windowsissa. Jälkimmäinen käyttää erillistä Brave-istuntoa ja paikallista Vite-esikatselua. Se tarkistaa koottujen sivujen asettelun, saavutettavuussääntöjä, kieliparit, harjoittelun ilman JavaScriptiä ja etenemisen kahdessa välilehdessä. Vain paikallinen Brave-asennus hyväksytään. Testiä ei käynnistetä GitHub Actionsissa. Automaattinen tarkistus kattaa vain osan saavutettavuudesta.

Katselmointikurssin esimerkeistä tarkistetaan oikean linkin valinta näppäimistöllä sekä vanhan suoran osoitteen toiminta. Testissä käytetään vain harjoituksen linkkiä ja otsikkoa erillisellä sivulla, jolla JavaScript on poissa käytöstä. Git-komennot tarkistetaan käsin erillisessä harjoitusrepossa. Testikoodi ei suorita oppitunneille kirjoitettuja komentolohkoja.

## Sisällön ylläpito

- Oppaiden lähteet ovat kansiossa `content/articles`. Englanninkielisen oppaan `original` on suomenkielisen oppaan julkaistu slug. Tiedostonimi ei välttämättä vastaa osoitetta.
- Kurssijärjestys on tiedostossa `src/config/site.ts`. Oppituntien lähde on `content/lessons/<id>.<kieli>.md`. Säilytä tunnisteet kielten ja otsikkomuutosten yli. Olennaisesti muuttunut harjoitus saa uuden tunnisteen ja uuden tarkistuksen.
- Suomi kootaan aina ensin. Aseta kurssin `englishReady` arvoon `false`, kun sen englanninkielinen kokonaisuus on kesken. Silloin koonti ohittaa kyseisen kurssin EN-tiedostot. Muut kurssit toimivat itsenäisesti. Kun EN-versio on tarkistettu, arvo `true` edellyttää jokaista jaksoa julkaistavassa tilassa. Tarkista myös kummankin kielen koonti ja hakutulokset. Lippu koskee paikallista koontia.
- Jokaisen jakson `check` sisältää kysymyksen, kolme vastaus–palauteparia ja oikean vaihtoehdon indeksin 0–2. Järjestys on yhteinen kieliparille. Tee uusiin jaksoihin myös sanastokytkentä tiedostossa `src/features/articles/ArticlesPage.tsx`. Julkaisukurssin ladattava sivu syntyy ensimmäisen jakson HTML-esimerkistä. Tarkista tiedosto ennen jakelua.
- Kurssin `nextCourse` ehdottaa jatkoa vain, jos seuraava kurssi on mukana samassa kieliversiossa. Pidä lähtötiedot tiedostossa `src/features/articles/Practice.tsx` ja kurssikuvan nimi muodossa `public/<id>.svg`. Selainharjoitusten näkymä on tiedostossa `src/features/articles/Lab.tsx` ja toiminta tiedostossa `src/lib/labs.ts`.
- Merkitse keskeneräinen teksti tilaan `draft`. Vain `published` sisällyttää sivun paikalliseen koontiin. Kurssin saman kielen kaikki jaksot julkaistaan yhdessä. Merkintä ei itsessään valtuuta tuotantojulkaisua.
- HTML on luotettujen ylläpitäjien kirjoittamaa. Tarkista myös koodiesimerkit, linkit ja tekijätiedot. Julkinen kansio kopioidaan sellaisenaan. Älä sijoita sinne luonnoksia tai yksityistä aineistoa.
- `npm run content:sync` tuottaa hakemiston, sivukartan ja robots-tiedoston. Osoitteet ja kieliparit muodostetaan tiedostossa `src/lib/catalog.ts`. Älä muokkaa generoituja tiedostoja käsin.
- Uusi rakenne ei lataa vanhaa analytiikka- tai reseptikäyttöliittymää. Vanhat reseptiohjaukset ja laskentatestit säilyvät erillään.

## Ennen julkaisua

Noudata [julkaisun tarkistuslistaa](docs/launch-checklist.md) ja [projektiohjetta](AGENTS.md). [Linear-työnkulku](docs/linear-workflow.md) kuvaa suunnittelun. Aiemman huoltopalvelun työjono ja sisältökartta ovat historiallista taustaa.
