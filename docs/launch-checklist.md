# Oppimisympäristön julkaisun tarkistuslista

Käytä samaa tarkistettua revisiota katselmoinnissa, kokeilussa ja julkaisupäätöksessä. Alla olevat kohdat ovat tarkistettavia ehtoja.

## Lähteet ja koonti

- Varmista haara, pohja, muutokset ja käytössä olevat automaatiot. Nykyinen GitHub-työnkulku voi käynnistyä PR:stä ja main-pushista. Cloudflare Pages -projekti on aiemmin ollut Git-kytketty. Varmista nykyiset asetukset ja erilliset ajoluvat ennen etätoimia.
- Aja npm ci, npm test, npm run build, npm audit ja pwsh -File scripts/lint-markdown.ps1. Tarkista myös git diff --check. Selvitä auditoinnin havainnot.
- Tarkista valmiista dist-kansiosta kaikki reitit. Juurisivuilla käytetään index.html-tiedostoa, muissa osoitteissa reittikohtaista .html-tiedostoa. Varmista kieliparit, julkaisukelpoiset sisällöt, hakuaineistot, suorat linkit ja linkkien esikatselut.
- Aja [paikallinen reittitesti](../README.md#cloudflare-pagesin-paikallinen-reittitesti) samaa koontia vasten. Tarkista erikseen vanhojen osoitteiden säilyminen vertaamalla niitä aiempaan sivukarttaan.
- Testaa vanhat 21 osoitetta sekä neljä reseptiohjausta oikean palvelun ympäristössä. Tarkista molemmilla kielillä todellinen HTTP 404, puuttuva kuva ja osoitteet loppukauttaviivalla ja ilman. Viten esikatselu ei todista Cloudflaren toimintaa.

## Kurssit ja kielet

- Varmista, että ensikertalainen pystyy rakentamaan paikallisen sivun ja korjaamaan linkin säilyttäen toisen muutoksen. Kirjaa ympäristö ja kohdat, joissa hän tarvitsi apua.
- Vertaile molempien kielten lähtötiedostoja ja tee jokainen näyttötehtävä tyhjästä. Kokeile komentorivitehtävää myös aidossa Linux-ympäristössä. Toista lopputyön linkki-, näppäimistö- ja syötekokeet alkuperäisellä sekä muuttuneella paikkarajalla. Anna luovutusaineisto toisen ylläpitäjän kokeiltavaksi ennen kuin merkitset riippumattoman tarkistuksen tehdyksi.
- Aja [projektikurssien kokeet](../README.md#projektikurssien-käyttö) aloitus- ja mallitiedostoilla. Varmista erikseen näytön uusi vaatimus. Kokeile kielenvaihtoa sekä ladattua luovutuspohjaa tyhjillä ja osittaisilla valinnoilla. Tarkista lähtötaulun tilaviesti ruudunlukijalla.
- Aja [työelämäprojektien](../README.md#työelämäprojektit) paikalliset testit. Tarkista vuoron 409 ja käsin vahvistettu uusinta kahdessa välilehdessä sekä lainan molemmat saldot varastopulan jälkeen. Varmista, että epäonnistunut testi tai ero Git-versioon estää pakkaamisen ja että olemassa oleva ZIP säilyy. Pysäytä harjoituspalvelut.
- Aja [ylläpitokurssien kokeet](../README.md#palveluiden-ylläpito). Käynnistä korjattu Docker-harjoitus omassa erillisessä Linux-konttiympäristössä. Tarkista käyttäjätunnus, molemmat porttiohjaukset vuorotellen, loki, mittaus ja pysäytys koodilla 0. Tarkista myös julkaisun vanhentunut hyväksyntä ja puuttuva palautustapahtuma.
- Jos jaat yhden tiedoston version, tee se tarkistetusta koonnista. Aja `npm run test:offline -- <tiedostopolku>` ja varmista myös hakutulosten avaaminen, lataukset ja eteneminen ilman verkkoyhteyttä.
- Kokeile julkaisukurssia sekä valmiilla esimerkillä että omalla harjoituksella. Käytä vain erikseen hyväksyttyä harjoitusympäristöä. Varmista GitHubin rajattu pääsy, käytössä olevat maksuttomat vaihtoehdot sekä sivun julkaisu, päivitys ja palautuminen.
- Suomenkielinen versio tarkistetaan ensin. Viimeistele englanninkielinen vastine heti tarkistuksen jälkeen ja varmista itsenäinen EN-suoritus. Jos jompikumpi ei ole valmis, rajaa kyseinen versio pois julkaistavasta aineistosta. Tarkista vastaavat kurssikortit ja linkit.
- Ehdotettu otos kummallakin kielellä on kolme paikallisen kurssin ensikertalaista, joista yksi jatkaa julkaisuun, sekä kaksi suoraan julkaisemisesta aloittavaa. Tarkista tulos ja yhden muuttuneen tehtävän ratkaisu. Käytä eri ihmisiä kieliversioille. Älä tallenna henkilökohtaisia tietoja.

### Jatkokurssien näyttö

- Toista Git-harjoitus omassa uudessa paikallisessa kansiossa ilman etärepoa. Tarkista main- ja gate-haarojen yhteinen kanta, UU-tila, kolmen vaiheen sisältö ja keskeytys puhtaasta lähtötilasta. Toista yhdistäminen, ratkaise ristiriita ja tarkista molemmat vanhemmat, täsmällinen reittirivi sekä puhdas lopputila. Pyydä oppijaa perustelemaan, milloin tarvitaan järjestäjän päätös.
- Varmista, että GitHub-harjoituksen ensimmäisen ehdotuksen rikkinäinen linkki havaitaan ja korjattu linkki toimii. Viimeisessä tapauksessa napsautus onnistuu, vaikka vanha suora osoite lakkaa toimimasta. Tarkista, että katselmoija erottaa eri versioiden testit ja osaa nimetä puuttuvan tarkistuksen.
- Kokeile molemmat selainharjoitukset, virheelliset syötteet, uudelleenaloitus ja kielenvaihto. Varmista, ettei simulaation läpäisy merkitse jaksoa tehdyksi. Arvioi osaaminen erikseen oppijan tekemästä ratkaisusta ja perusteluista.

## Käytettävyys ja yksityisyys

- Tarkista Bravessa työpöytä ja fyysinen puhelin, 320 CSS-pikselin leveys, 200 prosentin tekstisuurennus, näppäimistö, kohdistus ja ruudunlukija. Arvioi kaikki soveltuvat WCAG 2.2 A- ja AA-kohdat.
- Kokeile kumpaakin lähtötehtävää, ladattavaa HTML-sivua sekä jokaista vastausta ilman JavaScriptiä. Vastausten katsominen ei merkitse tehtävää tehdyksi. Arvioi molempien lopputehtävien soveltava harjoitus myös yhden lähtötiedon vaihtuessa.
- Avaa molemmilta kursseilta eri jakso, vaihda kieli ja palaa omaan kohtaan kummallakin kurssilla. Kokeile tyhjennyksen perumista, vahvistamista sekä vioittunutta ja estettyä tallennustilaa. Testaa sanaston suora linkki, kielenvaihto ja paluu hakutuloksiin.
- Testaa kuuntelu oikealla kielellä, puuttuva ääni, lopetus, kopiointi, kielenvaihto, tyhjennys ja estetty selaintallennus. Varmista lukusisältö ilman JavaScriptiä.
- Vertaa viiden samanlaisen mittausajon mediaania etusivulla, pitkällä oppaalla ja kummankin kurssin oppitunnilla. Tavoitteet ovat LCP enintään 2,5 s ja CLS enintään 0,1. Erota laboratoriohavainto käyttäjämittauksesta.
- Tarkista käsin palautteen toimituslupa ja toimivuus, tietosuojan yhteystieto, aikaisempien yhteydenottojen säilytyskäytäntö, selaintallennus, lokit ja mahdolliset palveluntarjoajan lisäämät skriptit. Älä lähetä testiviestiä ilman lupaa.
- Varmista, ettei huollon tilaamista, mainontaa tai analytiikkaa jää näkyviin sivuihin, hakuun tai esikatseluihin.

## Julkaisupäätös

- Nimeä vastuuhenkilöt ja kirjaa keskeneräiset kohdat. Hanki riippumaton katselmointi sekä omistajan erillinen lupa julkaistavalle versiolle. Varmista käyttöoikeudet myös esikatselussa.
- Tunnista toimiva palautuskohde ja sen sisältö. Varmista ettei palautus tuo vanhaa palvelutarjontaa takaisin huomaamatta.
- Julkaisun jälkeen varmista käyttöönotettu revisio, verkkotunnukset, reitit, palaute, tietosuoja ja kieliversiot. Keskeytä eteneminen poikkeaman vuoksi ja noudata erillisiä palautusvaltuuksia.
