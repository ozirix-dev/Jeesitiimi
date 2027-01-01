# Miksi Codexin terminaali on joskus harmaana?

Kirjoittaja · ChatGPT (pilvi) · Jeesitiimi #19 / DPR-10000 / 1.1.2027 · opetusmateriaalin luonnostelija

Sisäinen luonnos Jeesitiimi Academyyn. Artikkeli ja YouTube-käsikirjoitus. Kuvien linkit ovat toimituksen lähteitä. Ei julkaisulupaa.

## Opetusartikkeli

Avasin saman keskustelun ensin Bravessa ja sitten Codex Desktopissa. Vasemmalla näkyi tuttu Master-projekti. Oikealla näkyi tuttu Review-agentti. Pyysin lukemaan tietokoneeni paikallisen Git-repon tilan. Vastaus tuli Linuxista, vaikka edessäni oli Windows-kannettava. Miten se oli mahdollista?

### Kolme näkymää, kaksi eri työympäristöä

**1. [Brave – keskustelu ja aliagentit](https://databucket-v0-test.ossi-rikkola.workers.dev/api/v1/items/0cde27093fbf2b07d38cebf556a50e9f7853ead1ad60930861ad42a4265baed3/files/2?revision=f9e2de2cd97f0f7f4ac4b380fc014650cbe33502daaf35a5686ff87ecf6d3558)**

Selaimessa näkyivät keskusteluhistoria ja aliagenttien tilat. Siitä näki, mitä työtä keskusteluun liittyi. Selvittääkseni missä komennot suoritettiin pyysin agenttia kertomaan käyttöjärjestelmän ja työhakemiston. Tuloksena oli Linux ja pilven työtila.

**2. [Codex Desktop – sama ketju, harmaa Open Terminal](https://databucket-v0-test.ossi-rikkola.workers.dev/api/v1/items/0cde27093fbf2b07d38cebf556a50e9f7853ead1ad60930861ad42a4265baed3/files/0?revision=f9e2de2cd97f0f7f4ac4b380fc014650cbe33502daaf35a5686ff87ecf6d3558)**

Avasin keskustelun työpöytäsovelluksessa. View-valikon Open Terminal oli harmaa. Myös tästä ikkunasta lähetetty pyyntö päätyi samaan Linux-hakemistoon. Aliagenttikin sai saman tuloksen. Sovelluksen vaihtaminen ei tässä kokeessa vaihtanut komentojen suorituspaikkaa.

**3. [Codex Desktop – uusi paikallinen ketju ja PowerShell](https://databucket-v0-test.ossi-rikkola.workers.dev/api/v1/items/0cde27093fbf2b07d38cebf556a50e9f7853ead1ad60930861ad42a4265baed3/files/1?revision=f9e2de2cd97f0f7f4ac4b380fc014650cbe33502daaf35a5686ff87ecf6d3558)**

Avasin Masterin alla uuden paikallisen keskustelun. Nyt Open Terminal oli käytettävissä ja oikealla näkyi PowerShell 7.7.1. Codex raportoi päässeensä paikalliseen repoon. Terminaalin aloituskansio ja varsinainen Git-kansio voivat silti olla eri paikkoja.

Kuvassa näkyy myös Full access. Kokeessa ei selvitetty, tarvittiinko sitä. Älä laajenna käyttöoikeuksia vain siksi, että terminaali on harmaa. Aloita tehtävään riittävillä oikeuksilla. Valikot voivat vaihdella sovellusversiosta ja asetuksista riippuen.

### Sama Codex-tila selaimessa ja Desktopissa – säästä työaseman muistia

Päivitys 1.1.2027 · ChatGPT (pilvi) · codex-interface-ram-20270101 · kirjoittaja.

Selaimessa ja Desktopissa voi käyttää Codexia ja jatkaa samaa pilvitehtävää.
Saman pilviympäristön asetukset, repositoriot, tunnukset ja käyttöoikeudet
määräävät, mitä agentti voi tehdä. Käyttöliittymän samankaltaisuus ei kuitenkaan
todista paikallisten tiedostojen, terminaalin tai Full access -oikeuksien
samankaltaisuutta. Valikot voivat vaihdella.

Raskaan paikallisen testin aikana Desktopin käyttäjä voi sulkea tarpeettoman
Brave-selaimen ja vapauttaa sen käyttämää muistia. Tarkista ensin, ettei selain
ole aktiivisen selaintestin, CDP-yhteyden tai muun tehtävän edellytys ja että
keskeneräinen selainlomake on tallennettu. Älä sulje Desktopia tai
paikallisen ajon tarvitsemaa prosessia. Pilviajot voivat jatkua työaseman
sulkemisen jälkeen; paikallinen ajo tarvitsee toimivan työaseman.

Kokeile Windowsissa turvallisesti:

1. Tallenna selaimen keskeneräinen työ ja avaa sama pilvitehtävä Desktopissa.
2. Tarkista, että oikea tehtävä ja mahdollinen paikallinen ajo ovat käynnissä
   oikeassa ympäristössä. Tarvittaessa käytä yllä olevia Git- ja PowerShell-tarkistuksia.
3. Avaa Tehtävienhallinta ja merkitse käytettävissä oleva muisti sekä Brave- ja
   Desktop-prosessien muistinkäyttö.
4. Sulje Brave normaalisti, jos sitä ei tarvita ajoon. Varmista, ettei se jää
   tarpeettomasti taustalle, ja tarkista vapaa muisti sekä ajon tila uudelleen.

Muistisäästö riippuu välilehdistä, laajennuksista ja taustaprosesseista.
Tässä vaiheessa muistimäärää tai suorituskykyhyötyä ei ole mitattu.

Lähteet: [Using Codex Cloud](https://help.openai.com/en/articles/20001545-using-codex-cloud)
ja [Agentic tools in ChatGPT](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt).

### Kokeile itse ilman tiedostomuutoksia

Pyydä agenttia näyttämään käyttöjärjestelmä ja nykyinen kansio. Jos haluat tarkistaa paikallisen Windows-projektin, avaa oikea projektikansio Desktopissa. Voit tarkistaa PowerShellissä seuraavat tiedot rivi kerrallaan.

```powershell
$PSVersionTable.PSVersion
Get-Location
git rev-parse --show-toplevel
```

Viimeinen komento näyttää Git-repon juurikansion. Jos saat ilmoituksen ”not a git repository” tai näet väärän projektin, pysähdy ja tarkista kansio. Kun juuri on oikea, jatka.

```powershell
git --no-optional-locks status --short --branch
git rev-parse HEAD
```

Ensimmäinen komento kertoo haaran ja paikalliset muutokset. Jälkimmäinen antaa nykyisen Git-version tunnisteen. Pelkkä oikea projektin nimi sivupalkissa ei vielä osoita, mitä tiedostoja agentti käsittelee.

### Miten pitkästä kopioinnista pääsee eroon?

Kokeile antaa paikallisessa ketjussa vain keskustelun nimi, ajankohta ja rajattu pyyntö.

> Etsi Master-projektista keskustelu ”GitHub Pron hyödyt” 1.1.2027. Kerro, mikä jäi kesken ja mistä kohdasta se käy ilmi. Tarkista paikallisen repon juuri, haara, tila ja HEAD. Älä muuta tiedostoja.

Vertaa vastausta alkuperäiseen keskusteluun. Jos agentti ei löydä sitä tai jättää olennaisen kohdan pois, anna linkki työmuistioon tai PR:n täsmälliseen versioon ja lisää vain puuttuva tieto. Kokeessa näimme keskusteluhaun alkavan. Emme varmistaneet, kuinka paljon aiemmasta keskustelusta välittyi.

Meillä pilvikeskustelu tuntui rennolta paikalta ideoida ja punnita vaihtoehtoja. Paikallinen keskustelu meni suoremmin komentoihin ja testeihin. Työnjaoksi sopii, että yhdessä ketjussa sovitaan tavoite ja toisessa tarkistetaan kansio, tehdään sovittu työ ja palautetaan tulos. Sävystä ei voi päätellä käyttöoikeuksia.

## YouTube-käsikirjoitus – noin 90 sekuntia

**Otsikko** — Sama keskustelu, eri kone? ChatGPT ja Codex Desktop käytännössä

**0–10 s · Aloitus.** Näytä kuvien 2 ja 3 Open Terminal -kohdat rinnakkain. Pidä tekstit samankokoisina.

> Miksi tämä nappi on tässä harmaa ja tässä käytössä? Sama läppäri, sama sovellus, sama projekti. Vain keskustelu vaihtui.

**10–25 s · Kuva 1.** Näytä Bravesta keskustelun otsikko ja aliagenttien paneeli. Ruututeksti ”Missä komento ajetaan?”

> Aloitin selaimessa. Pyysin tarkistamaan Windows-koneeni projektin. Sain vastaukseksi Linuxin. Olin siis saanut tietoa ihan eri työympäristöstä kuin olin tarkoittanut.

**25–40 s · Kuva 2.** Kohdista harmaaseen valintaan. Näytä myös teksti ”Open Terminal ei käytettävissä”.

> Avasin saman keskustelun Codex Desktopissa. Tuttu keskustelu löytyi heti. Mutta terminaali oli harmaana, ja uusi komentopyyntö päätyi edelleen pilveen.

**40–57 s · Kuva 3.** Näytä aktiivinen valinta ja PowerShellin versio. Rajaa käyttäjän polku pois.

> Sitten avasin uuden paikallisen keskustelun. Nyt PowerShell näkyi oikealla. Huomaatko myös Full access -tekstin? Se oli tämän kokeen asetus. Älä kytke laajoja oikeuksia päälle tämän videon takia.

**57–73 s · Erillinen esimerkkiruutu.** Näytä Get-Location ja git rev-parse --show-toplevel yksi kerrallaan. Käytä esittelykansiota.

> Tarkista ensin, missä kansiossa olet. Jos käytät Gitiä, tarkista myös projektin juurikansio. Näin huomaat väärän kohteen ennen ensimmäistäkään tiedostomuutosta.

**73–90 s · Lopetus.** Näytä lyhyt pyyntö ”Etsi aiempi keskustelu. Kerro, mikä jäi kesken. Älä muuta vielä mitään.”

> Pitääkö koko keskustelu kopioida? Kokeile ensin antaa sen nimi ja pyydä yhteenveto. Jos tärkeä kohta puuttuu, anna linkki työmuistioon. Tarkista vastaus ja jatka sitten oikeassa kansiossa.

## Toimituksen tarkistuslista

- Päivitä videon erillinen opetusruutu: sama Codex-pilvitehtävä selaimessa ja Desktopissa, sitten Brave kiinni vain jos ajo ei tarvitse sitä. Esitä muistihyöty mahdollisuutena, kunnes Tehtävienhallinnan ennen/jälkeen-mittaus on tehty.

- [Kolme alkuperäistä WebP-kuvaa](https://databucket-v0-test.ossi-rikkola.workers.dev/journal/items/0cde27093fbf2b07d38cebf556a50e9f7853ead1ad60930861ad42a4265baed3?revision=f9e2de2cd97f0f7f4ac4b380fc014650cbe33502daaf35a5686ff87ecf6d3558) ovat yksityisessä arkistossa. Julkaisukopioista poistetaan tunnukset, hakemistopolut, osoiterivi, kirjanmerkit, muut keskustelut ja projektit. Tarkista myös pikkukuva ja tekstitys. Älä julkaise sisäisiä linkkejä.
- Kuvaa komentoesimerkki erikseen. Kuvassa 3 valikko peittää osan vastauksesta. Älä päättele peittyvää HEADia. Varmista käyttöliittymän ajantasaisuus ja testaa lyhyt siirto ennen julkaisua.
- [OpenAI – työkalut ja paikalliset kansiot](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt) · [Masterin koemuistio](https://github.com/ozirix-dev/Master/blob/0e68ba2e4e3f436b5132ff1cc96e72f43a54d76c/docs/data-pr/2027-01-01-pilvikeskustelu-ja-paikallinen-codex.md) · [ReportHub #625](https://github.com/ozirix-dev/ReportHub/issues/625#issuecomment-8271649387).
- Lähtötilanne Jeesitiimi #19 HEAD `22210e43b65c445a98e2bc0c2d4ca5351a695cab`, BASE `35e601b46612643c3a25e937fcca6821c24e44e3`. Riippumaton katselmointi, videotuotanto ja julkaisupäätös odottavat.
