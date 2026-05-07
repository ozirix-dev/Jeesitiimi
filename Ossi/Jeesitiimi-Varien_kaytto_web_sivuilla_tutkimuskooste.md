# Värien käyttö verkkosivuilla – tutkimuskooste ja käytännön malli

## 1. Tiivistelmä

Väri ei ole verkkosivulla pelkkä koriste. Se vaikuttaa siihen, mihin käyttäjä katsoo, mitä hän pitää tärkeänä, tuntuuko sivu uskottavalta, kuinka helposti tekstiä luetaan ja kuinka nopeasti käyttöliittymän tilat ymmärretään. Tutkimusten ja saavutettavuusstandardien yhteinen viesti on kuitenkin selvä: **värin tarkka sävy on harvoin tärkeämpi kuin kontrasti, johdonmukaisuus, hierarkia ja käyttökonteksti**.

Käytännön johtopäätös:

- Suunnittele sivu ensin niin, että se toimii lähes mustavalkoisena.
- Lisää väri vasta vahvistamaan hierarkiaa, brändiä, tunnetta ja toimintaa.
- Älä koskaan jätä olennaista tietoa pelkän värin varaan.
- Testaa kontrasti, väriroolit, hover/focus-tilat, virhetilat ja mobiilinäkymät.
- Pidä paletti tarkoituksella rajattuna: neutraalit, yksi pääväri, korkeintaan yksi vahva aksentti, sekä semanttiset tilavärit.
- Älä usko yksinkertaisia “sininen = luottamus, punainen = myynti” -taulukoita sellaisenaan. Ne ovat käyttökelpoisia lähtöhypoteeseja, eivät lakeja.

Fontteja käsitellään tässä vain kevyesti, koska erillinen typografiatutkimus on jo tehty. Värin kannalta tärkeintä on, että fonttikoko, riviväli, rivin pituus ja kontrasti tukevat toisiaan.

## 2. Mitä tutkimuksista voi sanoa varovasti mutta hyödyllisesti

### 2.1 Vahvimmat ja käytännössä luotettavimmat löydökset

1. **Tekstin ja taustan kontrasti on yksi tärkeimmistä väripäätöksistä.**
   - Riittävä kontrasti parantaa luettavuutta ja visuaalista hakua.
   - Matala kontrasti on yksi yleisimmistä esteettömyys- ja käytettävyysongelmista.

2. **Väri auttaa hierarkiassa, mutta liika väri heikentää sitä.**
   - Kun kaikki huutaa, mikään ei huuda.
   - Vahva väri kannattaa säästää tärkeisiin toimintoihin, tiloihin ja painotuksiin.

3. **Värin vaikutus luottamukseen ja miellyttävyyteen on todellinen, mutta kontekstisidonnainen.**
   - Samaa väriä ei voi irrottaa toimialasta, kohdeyleisöstä, kulttuurista, sisällöstä ja käyttötilanteesta.
   - E-commerce-sivulla rauhallinen, selkeä ja luettava väriympäristö voi tukea luottamusta paremmin kuin näyttävä mutta levoton paletti.

4. **Käyttäjät eivät näe värejä samalla tavalla.**
   - Värinäön poikkeamat, ikänäkö, valaistus, näytön laatu, käyttö ulkona, yötila ja selaimen asetukset vaikuttavat.
   - Varsinkin punainen–vihreä-erottelu on riskialtis, jos merkitys on vain värissä.

5. **Tarkka CTA-napin väri ei yksin ratkaise konversiota.**
   - Painikkeen havaittavuus, sijainti, kontrasti, teksti, ympäröivä tyhjä tila ja käyttäjän motivaatio ratkaisevat enemmän.
   - “Vihreä nappi voitti punaisen” -tyyppinen yksittäinen A/B-testi ei yleisty suoraan toiseen sivustoon.

6. **Väriroolit ovat parempia kuin irtoheksat.**
   - Hyvä sivusto ei käytä värejä tyyliin `#1d70b8` siellä täällä, vaan rooleina: `text`, `background`, `surface`, `primary`, `accent`, `success`, `warning`, `error`, `focus`.
   - Tämä tekee järjestelmästä ylläpidettävän, saavutettavan ja skaalautuvan.

### 2.2 Mitä väreistä ei pidä väittää liian itsevarmasti

Seuraavat väitteet ovat liian yksinkertaistettuja:

- “Sininen lisää aina luottamusta.”
- “Punainen lisää aina kiirettä ja konversiota.”
- “Vihreä on aina paras ostamiseen.”
- “Keltainen on aina huomion väri.”
- “Musta on aina premium.”
- “Valkoinen tila tekee aina modernin.”

Oikeampi muoto olisi:

- Sininen yhdistyy usein rauhallisuuteen, selkeyteen, teknologiaan, veteen, taivaaseen ja luotettavuuteen, mutta se voi tuntua myös kylmältä, geneeriseltä tai tylsältä.
- Punainen toimii hälytys-, virhe-, tarjous-, energia- ja vaarasignaalina, mutta voi myös lisätä kuormitusta tai tuntua aggressiiviselta.
- Vihreä sopii usein hyväksyntään, kasvuun, luontoon, onnistumiseen ja terveyteen, mutta ei saa olla ainoa onnistumisen merkki.
- Keltainen ja oranssi herättävät huomiota, mutta tekstipohjana ne ovat usein hankalia.
- Musta ja tummat pinnat voivat näyttää laadukkailta, mutta vaativat erittäin hyvää kontrasti- ja tilasuunnittelua.

## 3. Todistusaineiston tasot

Tätä aihetta kannattaa lukea kolmella tasolla.

| Taso | Aineiston tyyppi | Luotettavuus käytännön päätöksissä | Mihin käytetään |
|---|---|---:|---|
| 1 | WCAG, viralliset design systemit, saavutettavuusohjeet | Erittäin korkea | Minimitaso, auditointi, tuotantokelpoisuus |
| 2 | Web-/HCI-tutkimukset väreistä, luettavuudesta, luottamuksesta | Korkea–kohtalainen | Suunnitteluperiaatteet, hypoteesit, riskien vähentäminen |
| 3 | Markkinointi- ja väripsykologian yleistykset | Kohtalainen–matala | Brändin suunta, tunnelma, A/B-testien lähtöoletukset |

Käytännössä tuotantosivuston päätökset kannattaa tehdä näin:

1. Ensin saavutettavuus ja luettavuus.
2. Sitten visuaalinen hierarkia.
3. Sitten brändi ja tunnetila.
4. Lopuksi A/B-testaus tai käyttäjätesti, jos sivulla on kaupallinen tavoite.

## 4. Värin tärkeimmät tehtävät verkkosivulla

### 4.1 Luettavuus

Värin ensimmäinen tehtävä on tehdä sisältö luettavaksi. Tämä koskee erityisesti:

- leipätekstiä
- otsikoita
- linkkejä
- nappeja
- lomakekenttiä
- virheilmoituksia
- taulukoita
- kuvien päälle asetettua tekstiä
- kortteja ja nostoja

Leipätekstissä väripäätös on yleensä tylsä mutta tärkeä: tumma teksti vaalealla taustalla tai vaalea teksti tummalla taustalla. Pitkän tekstin kohdalla sävyn voi pehmentää hieman, mutta kontrastia ei saa uhrata. Vaalea harmaa teksti valkoisella pohjalla on modernin näköinen vain siihen asti, kunnes joku yrittää lukea sitä.

### 4.2 Hierarkia

Väri kertoo käyttäjälle nopeasti:

- mikä on ensisijaista
- mikä on toissijaista
- mikä on klikattavaa
- missä käyttäjä on nyt
- mitä tapahtui
- mikä vaatii huomiota
- mikä on vaarallista

Hyvä hierarkia ei perustu vain väriin. Sen pitäisi syntyä yhdessä koon, sijainnin, tyhjän tilan, typografian, kontrastin, ikonien ja tekstin kanssa.

Esimerkki:

- Ensisijainen CTA: vahva pääväri, korkea kontrasti, selkeä label.
- Toissijainen CTA: reunus, hillitty tausta tai tekstipainike.
- Tertiäärinen toiminto: pelkkä linkki tai neutraali tekstipainike.

Jos kaikki kolme ovat samanvärisiä täytettyjä nappeja, käyttäjä joutuu miettimään. Se on yleensä huono merkki.

### 4.3 Brändi

Väri tekee brändistä tunnistettavan. Verkkosivulla brändiväri ei kuitenkaan tarkoita, että koko sivu maalataan brändivärillä.

Parempi malli:

- Brändiväri näkyy logossa, tärkeissä CTA-painikkeissa, linkeissä, korostuksissa ja valituissa elementeissä.
- Suurin osa sivusta nojaa neutraaleihin taustoihin ja luettavaan tekstiin.
- Brändivärin ympärille rakennetaan käyttökelpoinen sävyskaala.

Heikompi malli:

- Pääväriä käytetään taustana, tekstinä, nappeina, ikoneina, korttien reunuksina ja koristeina kaikkialla.
- Lopputulos on raskas, eikä mikään erotu.

### 4.4 Toiminnan ohjaus

Väri voi ohjata käyttäjää kohti seuraavaa järkevää toimintoa. Tämä toimii parhaiten, kun:

- sivulla on yksi selvästi tärkein toiminto
- ensisijainen painike erottuu ympäristöstä
- painikkeen teksti on konkreettinen
- läheisyydessä on käyttäjää vakuuttava sisältö
- toissijaiset toiminnot eivät kilpaile päätoiminnon kanssa

Väri ei pelasta huonoa toimintalogiikkaa. Jos käyttäjä ei ymmärrä, mitä hänen pitäisi tehdä, kirkas nappi ei ratkaise ongelmaa. Se vain tekee ongelmasta kirkkaamman.

### 4.5 Tila ja palaute

Värillä merkitään usein tiloja:

- onnistuminen
- varoitus
- virhe
- informaatio
- valittu
- aktiivinen
- poissa käytöstä
- hover
- focus
- loading

Semanttiset tilavärit kannattaa määritellä erillään brändiväristä. Brändin pääväri ei saa olla sama kuin virheväri tai varoitusväri, ellei siihen ole todella hyvä syy.

Esimerkiksi:

| Rooli | Käyttö | Huomio |
|---|---|---|
| `success` | onnistuminen, tallennettu, valmis | Lisää myös teksti/ikoni, ei pelkkä vihreä |
| `warning` | riski, tarkista ennen jatkamista | Keltainen vaatii usein tumman tekstin |
| `error` | virhe, estävä ongelma | Lisää selkeä virheteksti ja kenttäkohtainen ohje |
| `info` | neutraali huomio | Ei saa näyttää virheeltä |
| `focus` | näppäimistöfokus | Erittäin tärkeä saavutettavuudelle |

## 5. Saavutettavuus: värisuunnittelun kova perusta

### 5.1 Kontrasti

Kontrasti tarkoittaa käytännössä sitä, erottuuko teksti tai käyttöliittymäelementti taustastaan. WCAG-standardin minimit ovat:

| Kohde | Minimitaso |
|---|---:|
| Normaali teksti | 4.5:1 |
| Suuri teksti | 3:1 |
| Käyttöliittymäkomponentit ja olennaiset grafiikan osat | 3:1 |
| AAA-tavoite normaalille tekstille | 7:1 |

Käytännön suositus:

- Älä suunnittele leipätekstiä juuri ja juuri 4.5:1 -rajalle, jos voit välttää sen.
- Pyri pitkissä teksteissä mieluummin selvästi vahvempaan kontrastiin.
- Muista tarkistaa myös hover-, active-, disabled- ja focus-tilat.
- Tarkista teksti kuvien, gradienttien ja videoiden päällä erikseen.

### 5.2 Älä käytä väriä ainoana merkityksenä

Väri ei saa olla ainoa tapa kertoa:

- mikä kenttä on virheellinen
- mikä arvo on negatiivinen
- mikä rivi on valittu
- mikä osuus kaaviossa tarkoittaa mitäkin
- mikä linkki on klikattava
- mikä tila on aktiivinen

Lisää värin lisäksi jokin muu signaali:

- teksti
- ikoni
- kuvio
- alleviivaus
- paksumpi reunus
- muoto
- label
- ARIA-merkintä tai ohjelmallinen tieto
- selkeä kenttäkohtainen virheviesti

Huono:

> Virheellinen kenttä on vain punaisella reunuksella.

Parempi:

> Punainen reunus + virheikoni + tekstinä “Sähköpostiosoite puuttuu” + kentän alla korjausohje.

### 5.3 Värinäön poikkeamat

Värinäön poikkeamat eivät tarkoita, että ihminen näkisi maailman mustavalkoisena. Yleisin ongelma liittyy punaisen ja vihreän erottamiseen. Se tarkoittaa web-suunnittelussa esimerkiksi tätä:

- punainen/vihreä-statuspari on riskialtis ilman tekstiä tai ikonia
- kaavioiden punainen ja vihreä viiva voivat näyttää liian samanlaisilta
- “klikkaa vihreää painiketta” ei ole riittävä ohje
- varoitus- ja onnistumisvärien pitää erottua myös kirkkauden ja muodon kautta

Hyvä testi on katsoa käyttöliittymää:

- harmaasävyisenä
- värisokeussimulaattorilla
- mobiilissa ulkovalossa
- tummassa tilassa
- 200 % zoomilla

### 5.4 Focus-tila

Näppäimistöfokus on yksi usein unohdetuista väriratkaisuista. Se ei ole koriste, vaan käyttöliittymän ohjausmekanismi. Focus-tilan pitää näkyä selvästi:

- linkeissä
- napeissa
- lomakekentissä
- korteissa, jos kortti on klikattava
- valikoissa
- modaleissa
- mobiilin ja desktopin yhteiskäyttöliittymissä

Focus-tilan ei kannata olla vain hillitty varjo tai lähes näkymätön reunus. Sen tehtävä on näkyä.

## 6. Tutkimuslöydökset: mitä valmiit tutkimukset kertovat

### 6.1 Teksti–tausta-yhdistelmät ja luettavuus

Web-sivujen tekstin ja taustan väriyhdistelmiä tutkineissa kokeissa toistuu sama käytännön suunta: korkea kontrasti auttaa lukemista ja visuaalista hakua.

Hallin ja Hannan tutkimuksessa käyttäjät lukivat kahta web-sivua eri teksti–tausta-väriyhdistelmillä. Tulokset tukivat sitä, että suurempi kontrastisuhde yleensä parantaa luettavuutta. Tutkimuksessa väriyhdistelmä ei kuitenkaan vaikuttanut merkitsevästi muistamiseen. Lisäksi käyttäjien suosimat värit, erityisesti siniset ja kromaattiset yhdistelmät, nostivat arvioita esteettisestä laadusta ja ostoaikomuksesta.

Tulkinta:

- Luettavuudessa kontrasti on tärkeämpi kuin “näyttävä” sävy.
- Esteettisyys voi vaikuttaa ostoaikomukseen, mutta se ei saa tapahtua luettavuuden kustannuksella.
- Väriyhdistelmä ei automaattisesti paranna muistamista.

### 6.2 Navigaatio ja visuaalinen haku

Lingin ja van Schaikin tutkimus tarkasteli tekstin ja taustan väriyhdistelmien vaikutusta web-sivujen navigaatiopalkin visuaaliseen hakuun. Korkeampi kontrasti johti nopeampaan hakuun ja sai paremmat käyttäjäarviot.

Tulkinta:

- Navigaation pitää olla nopeasti silmäiltävä.
- Linkkien, valikkojen ja aktiivisten kohtien kontrasti on käytettävyyttä, ei vain ulkonäköä.
- Sivun tärkeimmät reitit eivät saa hukkua visuaaliseen koristeluun.

### 6.3 Väri ja verkkosivun ensivaikutelma

Bonnardelin, Piolatin ja Le Bigotin tutkimukset keskittyivät verkkosivun värin vaikutukseen käyttäjien arvioihin, navigointiin ja muistamiseen. Tutkimuksessa värit vaikuttivat siihen, miten käyttäjät toimivat sivustolla ja miten he käsittelivät sivulta saamaansa tietoa.

Tulkinta:

- Väri voi vaikuttaa sekä subjektiiviseen arvioon että käyttäytymiseen.
- Verkkosivun ensivaikutelma ei synny vain sisällöstä, vaan myös visuaalisesta kokonaisuudesta.
- Värin vaikutusta ei pidä rajata “pidän / en pidä” -tasolle; se voi vaikuttaa myös navigointiin ja tiedon käsittelyyn.

### 6.4 Väri, luottamus ja kulttuuri

Cyrin, Headin ja Lariosin monimenetelmätutkimuksessa testattiin kolmea verkkosivun värikäsittelyä kolmessa kulttuuriryhmässä. Tutkimuksessa värin miellyttävyys oli merkittävä tekijä verkkosivun luottamuksen ja tyytyväisyyden kannalta, ja kulttuurien välillä havaittiin eroja.

Tulkinta:

- Väri voi vaikuttaa luottamukseen ja tyytyväisyyteen.
- Värimieltymykset eivät ole täysin universaaleja.
- Jos sivusto toimii useilla markkinoilla tai kielialueilla, väripäätöksiä ei kannata tehdä vain yhden kohderyhmän intuition perusteella.

### 6.5 E-commerce ja luottamus

E-commerce-kontekstissa värit vaikuttavat osana sivuston “atmosfääriä”: ne osallistuvat luettavuuteen, navigointiin, tuotetiedon hahmottamiseen ja yleiseen turvallisuuden tunteeseen. Tutkimuskirjallisuudessa väri nähdään yhtenä käyttöliittymän piirteenä, joka voi tukea tai heikentää luottamusta.

Käytännössä tämä tarkoittaa:

- Tuotekuvat ja tausta eivät saa taistella keskenään.
- Ostopolun pitää tuntua rauhalliselta ja ennustettavalta.
- Virhetilojen pitää olla selkeitä, mutta ei paniikkia aiheuttavia.
- Kassalla väriä kannattaa käyttää ohjaamiseen, ei tunnelmamaalaukseen.
- Maksu-, toimitus- ja palautustietojen pitää olla luettavia, ei piilotettu vaaleanharmaaseen sivuhuomautukseen.

### 6.6 Väripsykologia ja käyttäytyminen

Väripsykologian laajoissa katsauksissa todetaan, että väri voi kantaa merkityksiä ja vaikuttaa tunteisiin, kognitioon ja käyttäytymiseen. Samalla aihe on metodologisesti vaikea: tuloksiin vaikuttavat sävy, kirkkaus, kylläisyys, konteksti, kulttuuri, aiempi kokemus, tehtävä ja ympäristö.

Mehtan ja Zhun tunnetussa tutkimuksessa punainen tuki tarkkuutta vaativia tehtäviä ja sininen luovia tehtäviä. Myöhemmät tutkimukset ovat täydentäneet kuvaa: tehtävän vaikeus ja konteksti voivat muuttaa vaikutusta.

Tulkinta web-suunnitteluun:

- Punainen sopii virheisiin, varoituksiin ja kriittisiin huomioihin, mutta sitä ei pidä levittää joka paikkaan.
- Sininen on turvallinen ja usein hyväksytty käyttöliittymäväri, mutta liiallisena se voi olla geneerinen.
- Väriä voi käyttää halutun mielentilan tukena, mutta sen pitää palvella käyttöä.

### 6.7 Värimieltymykset ja assosiaatiot

Ekologisen valenssin teoria selittää värimieltymyksiä sillä, että ihmiset pitävät väreistä, jotka liittyvät heille miellyttäviin asioihin, ja torjuvat värejä, jotka liittyvät epämiellyttäviin asioihin. Tämä on hyödyllinen muistutus: värin merkitys ei synny tyhjästä, vaan kokemusten ja assosiaatioiden kautta.

Esimerkiksi:

- sininen: taivas, vesi, teknologia, rauhallisuus
- vihreä: luonto, kasvu, terveys, hyväksyntä
- punainen: veri, vaara, virhe, energia, tarjous
- keltainen: aurinko, huomio, varoitus
- ruskea: maa, puu, ruoka, käsityö, mutta myös tunkkaisuus väärässä kontekstissa
- musta: ylellisyys, voima, vakavuus, mutta myös raskaus
- valkoinen: tila, puhtaus, yksinkertaisuus, mutta myös kliinisyys

Nämä eivät ole sääntöjä. Ne ovat suunnitteluhypoteeseja.

## 7. Värien roolit hyvässä web-järjestelmässä

### 7.1 Neutraalit värit

Neutraalit värit ovat verkkosivun runko. Niitä käytetään:

- taustoihin
- pintoihin
- kortteihin
- reunoihin
- jakajiin
- leipätekstiin
- metatekstiin
- varjojen korvikkeena
- layoutin rytmittämiseen

Hyvä neutraalijärjestelmä sisältää yleensä:

| Rooli | Esimerkki käyttötarkoituksesta |
|---|---|
| `background` | sivun päätausta |
| `surface` | kortit, nostot, lomakealueet |
| `surface-muted` | kevyet taustat, infolaatikot |
| `border` | reunat, jakajat |
| `text` | ensisijainen teksti |
| `text-muted` | metatieto, vähemmän tärkeä teksti |
| `text-inverse` | teksti tummalla tai brändivärisellä pinnalla |

Neutraalit ovat usein tärkeämpiä kuin brändiväri, koska käyttäjä näkee niitä enemmän.

### 7.2 Pääväri

Pääväri on brändin tai palvelun tunnistettava käyttöliittymäväri. Sitä käytetään:

- ensisijaisessa CTA:ssa
- linkeissä tai aktiivisissa elementeissä
- valituissa navigaatiokohdissa
- tärkeissä korostuksissa
- pienissä brändillisissä yksityiskohdissa

Pääväristä tarvitaan yleensä ainakin:

- vaalea sävy taustoille
- normaali sävy painikkeille ja linkeille
- tumma sävy hover-/active-tiloihin
- tekstille sopiva kontrastipari

### 7.3 Aksenttiväri

Aksenttiväri on vaarallinen mutta hyödyllinen. Se toimii, kun sitä on vähän.

Hyviä käyttökohteita:

- kampanjanosto
- yksittäinen huomio
- uusi ominaisuus
- hero-alueen pieni visuaalinen vastapaino
- kuvitus

Huono käyttötapa:

- aksenttiväri kilpailee päävärin kanssa jokaisella sivulla
- aksenttiväristä tulee toinen pääväri ilman sääntöjä
- aksenttia käytetään myös virheisiin tai varoituksiin

### 7.4 Semanttiset värit

Semanttiset värit kertovat merkitystä. Ne eivät ole ensisijaisesti brändiä, vaan käyttöä.

| Värirooli | Tyypillinen merkitys | Muista aina |
|---|---|---|
| `success` | onnistui, valmis, hyväksytty | Lisää teksti tai ikoni |
| `warning` | tarkista, riski, huomio | Keltainen vaatii tumman tekstin |
| `error` | virhe, estävä ongelma | Anna korjausohje |
| `info` | neutraali lisätieto | Älä tee siitä varoituksen näköistä |
| `focus` | näppäimistöfokus | Tee selvästi näkyväksi |

### 7.5 Datavärit

Kaaviot ja dashboardit tarvitsevat oman värimallinsa. Brändipaletti ei usein riitä.

Datavärien perusjaottelu:

| Datatyyppi | Palettityyppi | Esimerkki |
|---|---|---|
| Kategoriat | kvalitatiivinen | tuotteet, ryhmät, kunnat |
| Järjestys / määrä | sekventiaalinen | pieni → suuri |
| Poikkeama keskikohdasta | divergoiva | alle / yli tavoitteen |
| Korostus | focus-paletti | yksi sarja korostetaan, muut harmaana |

Hyvä käytäntö:

- Älä anna jokaiselle pylväälle eri väriä, jos värit eivät tarkoita mitään.
- Käytä samaa väriä samalle muuttujalle koko raportissa.
- Käytä suoria label-tekstejä aina kun mahdollista.
- Älä luota punaiseen ja vihreään ainoana erona.
- Testaa paletti värinäön poikkeamilla.

## 8. Käyttökohteet sivustotyypeittäin

### 8.1 Sisältö- ja blogisivusto

Päätehtävä on lukeminen. Värin pitää palvella rauhaa, rytmiä ja selailtavuutta.

Suositus:

- neutraali tausta
- erittäin luettava tekstiväri
- selkeä linkkiväri
- maltillinen pääväri CTA:lle ja nostoille
- ei liikaa taustavärejä artikkelin sisällä
- koodilohkoille, lainauksille ja huomautuksille omat mutta hillityt pinnat

Vältä:

- liian vaaleaa metatekstiä
- linkkejä, jotka erottuvat vain värillä ilman hover/focus-alleviivausta
- värillisiä laatikoita jokaisen kappaleen ympärillä
- hero-alueita, joissa teksti on kuvan päällä ilman riittävää kontrastia

### 8.2 Yrityssivusto

Päätehtävä on uskottavuus ja yhteydenotto. Värin pitää tukea ammattimaisuutta.

Suositus:

- yksi selvä brändiväri
- neutraali ja rauhallinen pohja
- CTA erottuu, mutta ei näytä mainosbannerilta
- referenssit, palvelukortit ja yhteydenottolohko rytmitetään pinnoilla
- kuvien värimaailma sovitetaan palettiin

Vältä:

- “kaikki on brändivärillä” -ratkaisua
- liian monta aksenttia
- neon-värejä, ellei brändi todella vaadi sitä
- huonosti erottuvia lomakekenttiä

### 8.3 E-commerce

Päätehtävä on ostamisen luotettava eteneminen. Värin pitää auttaa tuotteen valintaa, saatavuuden ymmärtämistä ja kassalle etenemistä.

Suositus:

- tuotekuville rauhallinen ympäristö
- ostonappi selkeästi ensisijainen
- hinta, saatavuus, toimitus ja palautus luettaviksi
- virhetilat erittäin selkeiksi
- kampanjavärit rajatusti
- kassalla vähemmän brändikoristelua, enemmän selkeyttä

Vältä:

- punaista kaikkialla alennusten takia
- vihreää onnistumisena ilman tekstiä
- harmaata “varastossa” / “ei varastossa” -erottelua ilman tekstiä
- liian himmeitä ehtoja ja lisäkuluja

### 8.4 SaaS ja sovellukset

Päätehtävä on työn tekeminen. Värin pitää olla järjestelmä, ei juliste.

Suositus:

- token-pohjainen värimalli
- tila- ja prioriteettivärit erikseen
- dashboardeille datapaletti
- selkeät focus- ja valintatilat
- varoitukset ja virheet käyttäjän työrauhan kannalta selkeiksi mutta hallituiksi

Vältä:

- jatkuvaa punaista, joka näyttää pysyvältä hälytystilalta
- statuksen näyttämistä vain pienellä väripisteellä
- tummaa teemaa ilman kunnollista pintahierarkiaa
- brändivärin käyttöä jokaisessa ikonissa

### 8.5 Uutis- ja paikallismediasivusto

Päätehtävä on nopea hahmottaminen ja luottamus. Värin pitää auttaa sisältöä, ei varastaa pääroolia.

Suositus:

- selkeä musta/valkoinen tai pehmennetty neutraali tekstipohja
- osastoille hillityt tunnusvärit, jos niitä käytetään
- tärkeille nostoille rajattu korostusväri
- mainosten ja toimituksellisen sisällön erottelu selkeästi
- linkkien ja luettujen tilojen johdonmukaisuus

Vältä:

- jokaisen uutiskategorian eri räikeää väriä
- hero-kuvan päällä huonosti erottuvaa otsikkoa
- visuaalista sekamelskaa, jossa mainokset, kategoriat ja CTA:t kilpailevat keskenään

## 9. Paletin rakentamisen käytännön malli

### 9.1 Aloita mustavalkoisesta

Tee ensin sivun rakenne ilman värejä:

- otsikkohierarkia
- leipäteksti
- kortit
- CTA:t
- navigaatio
- lomakkeet
- tilat
- tyhjä tila

Kysy:

- Ymmärtääkö käyttäjä, mikä on tärkeintä?
- Näkyykö ensisijainen toiminto ilman väriä?
- Erottuvatko osiot toisistaan?
- Voiko sivua silmäillä?

Jos vastaus on ei, väri ei ole vielä ratkaisu. Rakenne on ensin korjattava.

### 9.2 Valitse neutraali skaala

Tarvitset yleensä 8–12 neutraalia sävyä, mutta käyttöliittymässä niistä käytetään vain muutamaa kerrallaan.

Esimerkkiroolit:

```css
:root {
  --color-bg: #ffffff;
  --color-surface: #f7f7f8;
  --color-surface-strong: #eeeeef;
  --color-border: #d7d7da;
  --color-text: #18181b;
  --color-text-muted: #5f6068;
}
```

Tässä olennaista ei ole juuri nämä heksat, vaan rooliajattelu.

### 9.3 Valitse pääväri ja sen sävyt

Pääväristä kannattaa määritellä vähintään:

```css
:root {
  --color-primary-bg: #eef4ff;
  --color-primary: #255ec1;
  --color-primary-hover: #1f4fa3;
  --color-primary-text: #ffffff;
}
```

Tarkista jokainen yhdistelmä:

- pääväri + valkoinen teksti
- pääväri + tumma teksti, jos käytössä vaalea sävy
- hover-väri + teksti
- disabled-tila + teksti
- focus-rengas + ympäristö

### 9.4 Lisää semanttiset värit

```css
:root {
  --color-success-bg: #eaf7ef;
  --color-success: #137a3d;
  --color-warning-bg: #fff4d6;
  --color-warning: #8a5a00;
  --color-error-bg: #fdecec;
  --color-error: #b42318;
  --color-info-bg: #eef6ff;
  --color-info: #1b5fa7;
  --color-focus: #ffdd00;
}
```

Tarkista, että nämä eivät ole pelkkiä koristeita. Niillä pitää olla sovitut käyttötavat.

### 9.5 Dokumentoi säännöt

Väripaletti ilman käyttöohjeita on vain värikartta.

Dokumentoi ainakin:

- mitä väriä käytetään tekstissä
- mitä väriä käytetään linkeissä
- ensisijainen painike
- toissijainen painike
- focus-tila
- virheet
- varoitukset
- onnistumiset
- korttien taustat
- kuvien päälle tulevat overlayt
- kaaviovärit
- tumman tilan vastineet, jos käytössä

## 10. Värien määrä

Yleinen käytännön sääntö:

- 1 pääväri
- 1 mahdollinen aksentti
- 3–6 aktiivisesti käytettävää neutraalia
- 4 semanttista väriä
- erillinen datapaletti tarvittaessa

Kaikkea ei tarvitse näyttää käyttäjälle yhtä aikaa.

### 10.1 Pieni sivusto

Pienelle yritys- tai sisältösivustolle riittää usein:

| Rooli | Määrä |
|---|---:|
| Pääväri | 1 |
| Aksentti | 0–1 |
| Neutraalit | 4–6 |
| Tilavärit | 3–4 |
| Datavärit | ei välttämättä |

### 10.2 Laaja sovellus

Laaja sovellus tarvitsee enemmän rooleja, mutta käyttäjälle näytetään silti hallittu määrä.

| Rooli | Määrä |
|---|---:|
| Pääväri | 1 |
| Tukiväri | 1 |
| Neutraalit | 8–12 |
| Tilavärit | 4–6 |
| Datapaletti | 6–12, käyttökohtaisesti |
| Teemavariantit | light/dark/high contrast |

## 11. Tumman tilan erityisriskit

Tumma tila ei ole vain vaalean teeman käänteinen versio.

Yleisiä ongelmia:

- valkoinen teksti puhtaalla mustalla tuntuu pitkään luettuna kovalta
- harmaat pinnat puuroutuvat, jos sävyeroja ei ole tarpeeksi
- brändiväri voi loistaa liian voimakkaasti
- varoitus- ja virhevärit voivat näyttää liian aggressiivisilta
- kuvien, karttojen ja kaavioiden kontrasti ei enää toimi
- varjot eivät toimi samalla tavalla kuin vaaleassa teemassa

Käytännön suositus:

- rakenna tumma tila omilla tokeneilla
- älä käytä automaattista invertteriä tuotantoratkaisuna
- tarkista kaikki semanttiset värit erikseen
- käytä pintatasoja: background, surface, elevated, overlay
- testaa pitkä lukeminen, ei vain dashboard-näkymää

## 12. Värien käyttö lomakkeissa

Lomakkeissa väriä tarvitaan, mutta se ei saa olla ainoa viestintä.

### 12.1 Normaalitila

Hyvä lomakekenttä:

- erottuu taustasta
- label on luettava
- reunus näkyy
- placeholder ei korvaa labelia
- focus-tila on selvä

### 12.2 Virhetila

Hyvä virhetila:

- kentän ympärillä selkeä visuaalinen merkki
- virhetekstissä kerrotaan ongelma
- korjausohje on konkreettinen
- ruudunlukijalle virhe on ohjelmallisesti yhdistettävissä kenttään
- virheen väri ei ole ainoa signaali

Huono virhetila:

- pelkkä punainen reunus
- “Virhe” ilman ohjetta
- virhe näkyy vasta lähetyksen jälkeen sivun yläreunassa, mutta kenttä jää epäselväksi

## 13. Linkit ja klikattavuus

Linkin pitää näyttää linkiltä. Pelkkä väri voi olla riittämätön, jos linkki on leipätekstin seassa.

Hyvä käytäntö:

- leipätekstissä linkki on värillinen ja/tai alleviivattu
- hover-tila muuttaa muutakin kuin sävyä, esimerkiksi alleviivausta tai taustaa
- focus-tila on erittäin näkyvä
- vierailtu linkki voi erottua, mutta senkin pitää säilyttää kontrasti

Napit ja linkit kannattaa erottaa roolin mukaan:

- Linkki vie toiseen paikkaan.
- Nappi tekee toiminnon.

Väri ei saa hämärtää tätä eroa.

## 14. CTA-värit

CTA-värin tärkein ominaisuus on erottautuminen sivun muusta ympäristöstä. Se ei tarkoita automaattisesti punaista, vihreää tai oranssia.

Hyvä CTA:

- erottuu taustasta
- on lähellä sitä sisältöä, joka perustelee toiminnon
- kertoo konkreettisesti mitä tapahtuu
- on visuaalisesti ensisijainen
- ei kilpaile viiden muun yhtä voimakkaan elementin kanssa

Huono CTA:

- väri on valittu siksi, että “punainen konvertoi”
- ympärillä on kolme muuta kirkasta väriä
- teksti on epämääräinen: “Lue lisää”, “Klikkaa tästä”
- painike ei näytä painikkeelta
- väri ei läpäise kontrastia

### 14.1 CTA-värin valinnan malli

1. Valitse brändiin sopiva pääväri.
2. Varmista, että se toimii painikkeena vaalealla ja/tai tummalla taustalla.
3. Tee toissijaisesta painikkeesta selvästi rauhallisempi.
4. Testaa hero, kortti, lomake ja kassa/konversiopolku.
5. Jos konversio on liiketoiminnallisesti tärkeä, tee A/B-testi vain yhdestä muuttujasta kerrallaan.

## 15. Hero-alueen värit

Hero-alueessa väri epäonnistuu usein siksi, että kaikkea halutaan kerralla:

- iso kuva
- iso otsikko
- gradientti
- brändiväri
- CTA
- koristekuvio
- taustablobit
- animaatio
- logo
- sosiaalinen todiste

Värin kannalta hyvä hero:

- otsikko on luettava kaikilla näytöillä
- CTA erottuu mutta ei näytä irralliselta
- tausta tukee viestiä
- kuva ei syö tekstiä
- mobiilissa väripinnat eivät muutu sekaviksi
- tekstin päällä oleva overlay on riittävä

Käytännön sääntö:

> Jos hero ei toimi mustavalkoisena, värit eivät korjaa sitä.

## 16. Kuvien ja värien yhteispeli

Kuvat ovat usein sivun suurin värilähde. Siksi palettiä ei pidä suunnitella irrallaan kuvista.

Tarkista:

- ovatko kuvat lämpimiä vai kylmiä
- onko kuvissa paljon vihreää, punaista, sinistä tai ruskeaa
- törmääkö brändiväri kuvien kanssa
- tarvitaanko kuvien päälle overlay
- pysyykö teksti luettavana eri kuvilla
- näyttääkö sivu yhtenäiseltä, jos kuvat tulevat eri lähteistä

Hyvä ratkaisu on tehdä kuville ohje:

- suositeltu valotus
- rajaukset
- taustan rauhallisuus
- värilämpö
- ei tekstiä kuvan sisällä, jos teksti voidaan tehdä HTML:nä
- kuvien päälle tulevan tekstin overlay-sääntö

## 17. Kaaviot, tilastot ja dashboardit

Kaavioissa väri ei ole tunnelma, vaan tiedon koodausjärjestelmä.

### 17.1 Älä väritä kaikkea

Jos pylväsdiagrammissa on 12 pylvästä ja jokainen pylväs on eri värinen ilman merkitystä, käyttäjä yrittää tulkita värejä turhaan. Yksi väri + yksi korostusväri on usein parempi.

### 17.2 Käytä oikeaa palettityyppiä

- Kategoriat: erottuvat värit.
- Järjestys: vaalea → tumma tai matala → korkea.
- Poikkeama: kaksi suuntaa ja neutraali keskikohta.
- Korostus: yksi tärkeä sarja värillä, muut harmaana.

### 17.3 Labelit voittavat legendan

Jos mahdollista, nimeä viivat ja sektorit suoraan kaavioon. Legendan ja värin yhdistäminen lisää kuormitusta ja on hankalaa värinäön poikkeamissa.

### 17.4 Punainen–vihreä on riskipari

Punainen ja vihreä ovat kulttuurisesti tuttuja tilavärejä, mutta ne eivät riitä yksin.

Käytä lisäksi:

- nuolia
- symboleja
- tekstiä
- plus/miinus-merkkejä
- kuvioita
- erilaista viivatyyliä

## 18. Kulttuuri ja kohderyhmä

Värien merkitys muuttuu kohderyhmän mukana. Sama väri voi tuntua:

- ammattimaiselta yhdessä kontekstissa
- kylmältä toisessa
- energiseltä yhdessä kulttuurissa
- aggressiiviselta toisessa
- premiumilta yhdessä kategoriassa
- synkältä toisessa

Kansainvälisissä tai monikielisissä palveluissa kannattaa varoa liian vahvoja oletuksia. Parempi kysymys ei ole “mitä tämä väri tarkoittaa universaalisti?”, vaan:

> Mitä tämä väri tarkoittaa tälle yleisölle tässä käyttötilanteessa?

## 19. Värien suhde fontteihin

Fontit eivät ole tämän muistion pääaihe, mutta väri ja typografia ovat käytännössä erottamattomia.

Tärkeimmät yhdistelmät:

- pieni fontti tarvitsee vahvemman kontrastin
- ohut fonttileikkaus tarvitsee vahvemman kontrastin
- pitkä leipäteksti tarvitsee rauhallisen taustan
- tiivis riviväli heikentää luettavuutta, vaikka kontrasti olisi kunnossa
- liian pitkä rivi väsyttää, vaikka värit olisivat hyvät
- tekstin pitää kestää 200 % suurennus ilman sisällön hajoamista

Kevyt typografinen minimi:

| Elementti | Suositus |
|---|---|
| Leipäteksti | riittävä koko, selkeä kontrasti, hyvä riviväli |
| Otsikot | koko ja paino ensin, väri vasta toisena |
| Linkit | erottuvat myös ilman täydellistä värinäköä |
| Pienet tekstit | älä tee liian vaaleiksi |
| Nappitekstit | kontrasti painikkeen taustaan aina tarkistettava |

## 20. Yleisimmät virheet

### 20.1 Vaaleanharmaa teksti valkoisella

Tämä on modernin minimalismin klassinen kompastuskivi. Näyttää kevyeltä Figma-näkymässä, mutta tuotannossa lukija siristelee.

Korjaus:

- tummenna tekstiväriä
- käytä vaaleaa harmaata vain jakajiin ja taustoihin
- älä käytä `text-muted`-väriä tärkeään sisältöön

### 20.2 Brändiväri kaikkialla

Jos pääväriä käytetään liikaa, se menettää merkityksensä.

Korjaus:

- rajaa pääväri CTA:han, linkkeihin ja valittuihin tiloihin
- anna neutraalien kantaa rakenne
- tee aksenttiväristä harvinainen

### 20.3 Väri ainoana tilana

Huono:

- vihreä piste = valmis
- punainen piste = virhe
- keltainen piste = odottaa

Parempi:

- piste + teksti
- väri + ikoni
- väri + label
- väri + ohjelmallinen status

### 20.4 Kontrastin tarkistus vain yhdelle tilalle

Usein normaali tila toimii, mutta hover, focus, disabled tai active ei.

Korjaus:

- tee kontrastitarkistus jokaiselle interaktiotilalle
- älä himmennä disabled-tekstiä niin paljon, että sitä ei voi lukea
- focus ei saa kadota brändivärin sisään

### 20.5 Gradientti tekstin alla

Gradientti voi olla hieno, mutta teksti gradientin päällä on riskialtis.

Korjaus:

- lisää overlay
- lukitse tekstialueen tausta
- käytä tekstiä kuvan ulkopuolella
- tarkista kontrasti gradientin vaaleimmassa ja tummimmassa kohdassa

### 20.6 Liian monta statusväriä

Jos järjestelmässä on success, positive, complete, valid, approved, confirmed ja active kaikki eri vihreinä, kukaan ei enää tiedä mitä mikäkin tarkoittaa.

Korjaus:

- yhdistä roolit
- nimeä värit käyttötarkoituksen mukaan
- dokumentoi tilat

## 21. Tarkistuslista värien arviointiin

### 21.1 Nopea 10 kohdan auditointi

1. Läpäiseekö leipäteksti vähintään WCAG AA -kontrastin?
2. Läpäisevätkö painikkeet ja linkit kontrastin kaikissa tiloissa?
3. Näkyykö focus-tila selvästi?
4. Onko virhetila ymmärrettävä ilman väriä?
5. Onko onnistumistila ymmärrettävä ilman väriä?
6. Onko sivulla yksi selkeä päätoiminto?
7. Onko paletti rajattu vai levoton?
8. Toimiiko sivu harmaasävyisenä?
9. Ovatko kuvan päällä olevat tekstit luettavia?
10. Onko värit dokumentoitu rooleina eikä vain heksakoodeina?

### 21.2 Laajempi auditointi

| Alue | Kysymys | Hyvä merkki |
|---|---|---|
| Teksti | Onko kontrasti riittävä? | Leipäteksti luettava myös mobiilissa |
| Hierarkia | Erottuvatko tärkeimmät asiat? | Käyttäjä näkee seuraavan toiminnon nopeasti |
| Brändi | Onko pääväri tunnistettava mutta hallittu? | Brändi näkyy ilman ylikäyttöä |
| Tilat | Ovatko error/success/warning/info selkeät? | Tila näkyy myös tekstinä tai ikonina |
| Linkit | Erottuvatko linkit tekstistä? | Linkin tunnistaa myös ilman hoveria |
| Focus | Näkyykö näppäimistökäyttö? | Focus-rengas on selvä kaikilla pinnoilla |
| Data | Käytetäänkö oikeaa palettityyppiä? | Värit vastaavat datan merkitystä |
| Mobiili | Toimiiko väri pienellä ruudulla? | CTA ja teksti säilyvät selkeinä |
| Dark mode | Onko oma token-malli? | Ei pelkkää automaattista invertteriä |
| Dokumentointi | Onko värien käyttöohje? | Kehittäjä ei arvaa värejä lennosta |

## 22. Käytännön päätösmalli: miten valitsen värit uudelle sivulle

### Vaihe 1: Määritä sivun tehtävä

Kysy:

- Myykö sivu?
- Opettaako sivu?
- Vakuuttaako sivu?
- Ohjaako sivu sovelluksen käyttöön?
- Näyttääkö sivu dataa?
- Onko käyttäjä kiireessä vai rauhassa?

Väri valitaan tehtävän mukaan.

### Vaihe 2: Määritä kohderyhmä

Kysy:

- Ikä?
- Kulttuuri ja kieli?
- Käyttölaite?
- Käyttöympäristö?
- Onko kyseessä asiantuntijayleisö vai laaja yleisö?
- Onko käyttäjällä stressiä, kiirettä tai epävarmuutta?

Väri, joka toimii teknologiaharrastajalle pimeässä dashboardissa, ei välttämättä toimi eläkeläiselle terveyspalvelun lomakkeessa.

### Vaihe 3: Tee rakenne ilman väriä

Jos sivu ei toimi ilman väriä, korjaa rakenne.

### Vaihe 4: Valitse neutraalit

Päätä:

- tausta
- pinta
- reunat
- ensisijainen teksti
- toissijainen teksti

### Vaihe 5: Valitse pääväri

Päätä:

- linkit vai napit?
- voiko sama väri toimia molemmissa?
- mikä on hover?
- mikä on focus?
- mikä on tumma tila?

### Vaihe 6: Lisää semanttiset värit

Pidä nämä erillään brändistä.

### Vaihe 7: Testaa kontrasti

Testaa vähintään:

- text/background
- muted text/background
- button text/button background
- link/background
- error text/error background
- focus/background
- chart colors/adjacent colors

### Vaihe 8: Testaa ilman väriä

Katso harmaasävyisenä ja värisokeussimulaattorilla.

### Vaihe 9: Tee käyttöohje

Kirjoita lyhyt sääntö jokaiselle värille.

### Vaihe 10: Testaa oikealla sisällöllä

Lorem ipsum ei paljasta ongelmia. Todellinen sisältö, todelliset kuvat ja todelliset virhetilat paljastavat.

## 23. Esimerkkimalli: kevyt väri-DNA sivustolle

Tämä on geneerinen malli, ei valmis brändipaletti.

```css
:root {
  /* Neutral */
  --color-bg: #ffffff;
  --color-surface: #f7f7f8;
  --color-surface-strong: #eeeeef;
  --color-border: #d7d7da;
  --color-text: #18181b;
  --color-text-muted: #5f6068;

  /* Brand / primary */
  --color-primary-bg: #eef4ff;
  --color-primary: #255ec1;
  --color-primary-hover: #1f4fa3;
  --color-primary-text: #ffffff;

  /* Semantic */
  --color-success-bg: #eaf7ef;
  --color-success: #137a3d;
  --color-warning-bg: #fff4d6;
  --color-warning: #8a5a00;
  --color-error-bg: #fdecec;
  --color-error: #b42318;
  --color-info-bg: #eef6ff;
  --color-info: #1b5fa7;

  /* Interaction */
  --color-focus: #ffdd00;
}
```

Tärkeää:

- Tämä ei ole esteettömyystakuu.
- Jokainen käyttöpari pitää tarkistaa.
- Pääväri pitää sovittaa brändiin.
- Tummalle teemalle tarvitaan omat arvot.

## 24. Värien arviointiasteikko sivustolle

| Arvosana | Kuvaus |
|---|---|
| 10/10 | Värit tukevat käyttöä, ovat saavutettavia, dokumentoituja, brändillisiä ja rauhallisia. Kaikki tilat toimivat. |
| 8/10 | Hyvä tuotantotaso. Joitakin hiomiskohtia, mutta ei vakavia esteettömyys- tai hierarkiaongelmia. |
| 6/10 | Näyttää ehkä hyvältä, mutta kontrasti, tilat tai johdonmukaisuus vuotavat. |
| 4/10 | Värit ovat lähinnä koristeita. Käyttäjä joutuu arvaamaan. |
| 2/10 | Matala kontrasti, väri ainoana merkityksenä, sekava paletti. |
| 0/10 | Sivua ei voi käyttää luotettavasti. |

## 25. Suositus: tuotantokelpoinen väripolitiikka

Jos tästä tehdään projektikohtainen sääntö, hyvä minimi olisi:

1. Kaikki värit määritellään tokeneina.
2. Leipätekstin kontrastin tavoite on vähintään WCAG AA, mieluummin vahvempi.
3. Väri ei koskaan ole ainoa informaatiosignaali.
4. Focus-tila on pakollinen ja näkyvä.
5. Error/success/warning/info ovat semanttisia värejä, eivät brändikoristeita.
6. Hero-tekstiä ei saa asettaa kuvan päälle ilman kontrastitarkistusta.
7. CTA-väri valitaan erottuvuuden ja brändin mukaan, ei yleisen “paras väri” -väitteen mukaan.
8. Kaavioissa käytetään datan tyyppiin sopivaa palettia.
9. Väripaletti testataan harmaasävyisenä ja värinäön poikkeamilla.
10. Dark mode ei ole automaattinen invertteri, vaan oma token-kokonaisuus.

## 26. Lyhyt käytännön kaava

Hyvä verkkosivun värisuunnittelu:

> Rakenne ensin. Kontrasti toisena. Roolit kolmantena. Brändi neljäntenä. Tunne viidentenä. Testaus aina.

Jos järjestys käännetään niin, että aloitetaan tunnelmasta ja brändiväristä, lopputulos näyttää usein hetken hyvältä mutta toimii huonosti.

## 27. Lähdepohja ja jatkolukeminen

Tämä kooste perustuu erityisesti seuraaviin lähdetyyppeihin:

- W3C Web Content Accessibility Guidelines 2.2: kontrasti, värin käyttö, tekstin koon muuttaminen, non-text contrast ja tekstiväli.
- W3C Understanding -aineistot: Use of Color ja Contrast Minimum.
- Hall & Hanna: web-sivun teksti–tausta-väriyhdistelmien vaikutus luettavuuteen, muistamiseen, estetiikkaan ja ostoaikomukseen.
- Ling & van Schaik: tekstin ja taustan värien vaikutus visuaaliseen hakuun web-sivuilla.
- Bonnardel, Piolat & Le Bigot: värin vaikutus verkkosivun miellyttävyyteen, navigointiin ja kognitiivisiin prosesseihin.
- Cyr, Head & Larios: verkkosivun värimiellyttävyyden vaikutus luottamukseen ja tyytyväisyyteen eri kulttuureissa.
- Elliot & Maier: väripsykologian katsaus ihmisen tunteisiin, kognitioon ja käyttäytymiseen.
- Mehta & Zhu sekä myöhempi jatkotutkimus punaisen ja sinisen vaikutuksista erilaisiin kognitiivisiin tehtäviin.
- Singh: värin vaikutus markkinointiin ja kuluttajan ensiarvioon.
- MedlinePlus Genetics: värinäön poikkeamien yleisyys ja tausta.
- U.S. Web Design System: värien saavutettava käyttö, väriskaalat ja käytännön suunnittelumalli.
- GOV.UK Design System: toiminnalliset värit ja saavutettava värinkäyttö.
- IBM Carbon Design System: token-pohjainen värimalli, neutraalit pinnat ja roolit.
- UK Government Analysis Function: värien käyttö datavisualisoinneissa.
- ColorBrewer ja Adobe Color: palettien arviointi, värisokeussimulaatio ja kontrastin testaus.

## 28. Lopullinen johtopäätös

Värien käyttö verkkosivuilla kannattaa nähdä käyttöjärjestelmänä, ei makuasiana. Hyvä värijärjestelmä tekee sivusta luettavan, ohjattavan, tunnistettavan ja luotettavan. Huono värijärjestelmä tekee samasta sisällöstä sekavan, väsyttävän tai epäluotettavan.

Väri voi parantaa käyttökokemusta selvästi, mutta vain jos se asetetaan oikeaan rooliin. Se ei korvaa hyvää rakennetta, hyvää tekstiä, hyvää typografiaa eikä hyvää käyttöliittymälogiikkaa. Parhaimmillaan väri tekee jo valmiiksi selkeästä sivusta nopeamman, miellyttävämmän ja muistettavamman.

