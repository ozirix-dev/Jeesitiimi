import { Link } from "react-router-dom";

type InfoPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: Array<{
    title: string;
    body: string;
    bullets?: string[];
    link?: {
      label: string;
      to: string;
      external?: boolean;
    };
  }>;
  actionLabel?: string;
  actionTo?: string;
};

function InfoPage({ eyebrow, title, description, sections, actionLabel, actionTo = "/articles" }: InfoPageProps) {
  return (
    <section className="page-section">
      <div className="container container--narrow">
        <div className="page-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-intro__description">{description}</p>
        </div>

        <div className="article-layout">
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {section.link ? (
                <p>
                  {section.link.external ? (
                    <a className="text-link" href={section.link.to}>
                      {section.link.label}
                    </a>
                  ) : (
                    <Link className="text-link" to={section.link.to}>
                      {section.link.label}
                    </Link>
                  )}
                </p>
              ) : null}
            </section>
          ))}
          {actionLabel ? (
            <div className="hero-actions">
              <Link to={actionTo}>{actionLabel}</Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <InfoPage
      eyebrow="Meistä"
      title="Jeesitiimi auttaa etenemään askel kerrallaan."
      description="Jeesitiimi kokoaa tietokonehuollon ohjeita tilanteisiin, joissa kone hidastuu, levytila loppuu tai käyttäjä ei tiedä, mitä uskaltaa kokeilla itse."
      sections={[
        {
          title: "Miten ajattelemme huoltoa",
          body: "Hyvä huolto ei ala paniikista eikä myyntipuheesta. Ensin tunnistetaan oire, sitten arvioidaan tiedon arvo ja vasta sen jälkeen valitaan turvallinen seuraava askel.",
        },
        {
          title: "Mitä voit tehdä itse",
          body: "Pienissä ongelmissa ohje riittää usein: levytilaa voi vapauttaa, käynnistyviä ohjelmia tarkistaa ja päivitystilanteen katsoa ilman raskaita korjauksia.",
        },
        {
          title: "Milloin pitää pysähtyä",
          body: "Jos levy oireilee, tiedostoja katoaa, BitLocker kysyy avainta tai Windows ehdottaa palautusta, tärkeintä on varmistaa data ennen korjaamista.",
        },
      ]}
      actionLabel="Katso ohjeet"
    />
  );
}

export function ContactPage() {
  return (
    <InfoPage
      eyebrow="Yhteys"
      title="Ota yhteyttä, kun ohje ei riitä tai data voi olla vaarassa."
      description="Virallinen huolto-osoite on huolto@jeesitiimi.com. Jeesitiimi avautuu vaiheittain: oppaat ovat julkisia, ja huoltoapu sovitaan tapauskohtaisesti."
      sections={[
        {
          title: "Huolto-osoite",
          body: "Lähetä viesti osoitteeseen huolto@jeesitiimi.com. Älä lähetä salasanoja, palautusavaimia, henkilötunnuksia tai arkaluonteisia tiedostoja. Kerro ongelma mieluummin sanallisesti ja lisää kuvia vain, jos niissä ei näy yksityistä sisältöä.",
          link: {
            label: "Lähetä viesti",
            to: "mailto:huolto@jeesitiimi.com",
            external: true,
          },
        },
        {
          title: "Mitä kannattaa kertoa",
          body: "Hyvä alkuviesti auttaa arvioimaan, onko kyse pienestä jumista vai tilanteesta, jossa data pitää turvata ensin.",
          bullets: [
            "mitä kone tekee tai jättää tekemättä",
            "milloin ongelma alkoi",
            "käynnistyykö Windows normaalisti",
            "onko tärkeistä tiedostoista olemassa varmuuskopio",
            "kuuluuko outoja ääniä tai näkyykö virheilmoituksia",
          ],
        },
        {
          title: "Etäapu sovitusti",
          body: "Etäapu on mahdollinen sovitusti ja tarpeen mukaan, jos ongelma sopii etänä katsottavaksi. Alkuvaiheessa se tehdään kertaluonteisesti asiakkaan ollessa mukana. Etäapu ei korvaa datariskin arviointia.",
        },
        {
          title: "Toiminta-alue alkuun",
          body: "Paikan päällä tehtävä apu on alkuvaiheessa rajattua ja aina erikseen sovittavaa. Laitteen tuonti, nouto tai kotikäynti arvioidaan tapauskohtaisesti, eikä käynti- tai tuontitietoja julkaista sivulla.",
        },
        {
          title: "Hinta sovitaan ennen työtä",
          body: "Ensimmäinen yhteydenotto on tilanteen arviointia varten. Jos apu jatkuu, sovitaan seuraava askel ja hinta ennen työtä. Lisätyötä ei tehdä automaattisesti.",
        },
        {
          title: "Milloin aloita oppaista",
          body: "Jos kyse on hitaudesta, täydestä levystä tai yksittäisestä jumista eikä tärkeä data ole vaarassa, aloita ohjeista ja tee vain turvalliset tarkistukset.",
          link: {
            label: "Katso oppaat",
            to: "/articles",
          },
        },
        {
          title: "Mitä emme tee sokkona",
          body: "Älä kokeile resetointia, uudelleenasennusta, levykorjausta tai tiedostojen massapoistoa, jos tärkeät tiedot ovat vain yhdessä paikassa tai kone käyttäytyy oudosti. Ensin pitää arvioida tiedot ja laitteen tila.",
        },
      ]}
      actionLabel="Katso miten apu etenee"
      actionTo="/miten-apu-etenee"
    />
  );
}

export function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Tietosuoja"
      title="Tietosuoja Jeesitiimissä."
      description="Tämä tietosuojasivu koskee jeesitiimi.com-sivustoa, sähköpostiyhteydenottoja ja erikseen sovittuja tietokoneapu- tai huoltotilanteita. Päivitetty 7.5.2026."
      sections={[
        {
          title: "Rekisterinpitäjä",
          body: "Rekisterinpitäjä on Jeesitiimi / Ossi Rikkola. Tietosuoja-asioissa ja tietopyynnöissä voit aloittaa yhteydenoton osoitteeseen huolto@jeesitiimi.com. Erillistä tietosuojavastaavaa ei ole nimetty.",
          link: {
            label: "Lähetä viesti",
            to: "mailto:huolto@jeesitiimi.com",
            external: true,
          },
        },
        {
          title: "Mitä tietoja voidaan käsitellä",
          body: "Jeesitiimi voi käsitellä vain tilanteen hoitamiseen tarpeellisia tietoja. Tietoja voi syntyä sivuston käytöstä, sähköpostiyhteydenotosta, sovitusta huoltoavusta tai laskutuksesta, jos maksullinen työ toteutuu.",
          bullets: [
            "sivuston tekniset tiedot, kuten IP-osoite, selain- ja laiteympäristö, pyydetty osoite, ajankohta sekä Cloudflaren tekniset suojaus- ja lokitiedot",
            "yhteydenoton tiedot, kuten nimi tai sähköpostiosoite, viestin sisältö, ongelman kuvaus ja vapaaehtoiset liitteet tai kuvakaappaukset",
            "huoltoavun tiedot, kuten sovitut tehtävät, työn etenemisen muistiinpanot, laitteeseen liittyvät havainnot ja etäapu vain sovitusti",
            "laskutukseen ja kirjanpitoon tarvittavat tiedot, jos työstä sovitaan maksullisena palveluna",
          ],
        },
        {
          title: "Mitä ei pidä lähettää",
          body: "Älä lähetä salasanoja, BitLocker-avaimia, palautuskoodeja, henkilötunnuksia, maksukorttitietoja tai tarpeettomia yksityisiä tiedostoja. Virheilmoituksen teksti riittää usein paremmin kuin koko ruudun kuva.",
        },
        {
          title: "Miksi tietoja käsitellään",
          body: "Tietoja käsitellään eri perusteilla sen mukaan, mistä tilanteesta on kyse. Yhteydenottoon vastaaminen ja tilanteen arviointi perustuvat sopimusta edeltäviin toimiin tai sopimukseen. Huoltotyö perustuu sopimukseen. Sivuston toiminta ja suojaus perustuvat oikeutettuun etuun. Laskutus ja kirjanpito perustuvat lakisääteisiin velvoitteisiin.",
        },
        {
          title: "Cloudflare, Proton ja muut palveluntarjoajat",
          body: "Cloudflare toimii sivuston teknisenä julkaisu-, suojaus-, DNS- ja välimuistikerroksena, ja se voi käsitellä teknisiä loki- ja liikennetietoja palvelun tuottamiseksi. Proton Mail käsittelee sähköpostiviestit. Etäapuohjelmien tietoja käsitellään vain sovitun etäavun yhteydessä.",
          bullets: [
            "Google Analytics lisätään vain erillisen eväste- ja suostumusratkaisun jälkeen",
            "Cloudflare Web Analytics voidaan ottaa käyttöön myöhemmin, jos asetukset tarkistetaan ja käyttö kuvataan tällä sivulla",
            "palveluntarjoajat voivat sijaita EU- tai ETA-alueen ulkopuolella, jolloin käytetään palveluntarjoajien sopimus- ja siirtomekanismeja soveltuvin osin",
          ],
        },
        {
          title: "Evästeet ja analytiikka",
          body: "Sivusto ei tässä vaiheessa aseta ei-välttämättömiä analytiikkaevästeitä ennen erillistä käyttöönottoa. Sivustolla on valmiina evästeasetusten hallinta, jotta analytiikka voidaan myöhemmin kytkeä päälle vain käyttäjän hyväksynnällä. Välttämättömät tekniset evästeet tai vastaavat tiedot voivat tulla esimerkiksi Cloudflaren suojaus- tai liikenteenhallintatoiminnoista.",
          bullets: [
            "Google Analytics 4 otetaan käyttöön vain Basic consent -mallilla, jolloin Google-tagia ei ladata ennen käyttäjän hyväksyntää",
            "jos analytiikka lisätään, samalla lisätään selkeä evästebanneri, jossa käyttäjä voi hyväksyä tai hylätä analytiikan",
            "Evästeasetukset-linkistä voi tarkistaa tai muuttaa analytiikkavalinnan, jos analytiikka on otettu käyttöön",
            "analytiikan oikeusperuste on suostumus, kun kyse on Google Analyticsista tai muusta ei-välttämättömästä seurannasta",
          ],
        },
        {
          title: "Säilytysajat",
          body: "Tietoja säilytetään vain niin kauan kuin niitä tarvitaan yhteydenoton, sovitun työn, reklamaation, sopimuksen tai lakisääteisen velvoitteen vuoksi. Säilytysaika ei jää käyttäjän poistopyynnön varaan, vaan sitä rajataan etukäteen.",
          bullets: [
            "yhteydenotot, jotka eivät johda työhön: enintään 12 kuukautta viimeisestä viestistä",
            "huolto- tai apucaseen liittyvät viestit ja muistiinpanot: enintään 12 kuukautta asian päättymisestä, ellei pidempi säilytys ole tarpeen",
            "tarpeettomat liitteet ja kuvakaappaukset: poistetaan mahdollisimman pian arvioinnin jälkeen, lähtökohtaisesti 30 päivän sisällä",
            "laskut ja kirjanpitoaineisto: lakisääteisesti, käytännössä tositteet yleensä 6 vuotta ja tilinpäätös- tai kirjanpitoaineisto tarvittaessa pidempään",
            "salasanoja ja palautusavaimia ei tarkoituksellisesti tallenneta",
          ],
        },
        {
          title: "Rekisteröidyn oikeudet",
          body: "Sinulla voi tilanteen mukaan olla oikeus saada tietoa henkilötietojen käsittelystä, tarkastaa tiedot, pyytää tietojen oikaisua tai poistoa, rajoittaa käsittelyä, vastustaa käsittelyä ja pyytää tietojen siirtoa. Jos käsittely perustuu suostumukseen, suostumuksen voi peruuttaa.",
          bullets: [
            "pyynnöt aloitetaan osoitteeseen huolto@jeesitiimi.com",
            "pyynnön tekijän henkilöllisyys voidaan tarvittaessa varmistaa ennen tietojen luovuttamista tai poistamista",
            "voit tehdä valituksen tietosuojavaltuutetulle, jos katsot että henkilötietojasi on käsitelty väärin",
          ],
        },
        {
          title: "Tietoturva ja käytännön rajat",
          body: "Jeesitiimi pyytää lähettämään vain ongelman arviointiin tarpeelliset tiedot. Etäapu tehdään sovitusti ja asiakkaan ollessa mukana. Asiakastietoja, salasanoja, recovery key -tietoja tai yksityisiä kuvakaappauksia ei kirjata GitHubiin, Lineariin tai ReportHubiin.",
        },
      ]}
      actionLabel="Ota yhteyttä turvallisesti"
      actionTo="/contact"
    />
  );
}

export function ServicePathPage() {
  return (
    <InfoPage
      eyebrow="Miten apu etenee"
      title="Ensin katsotaan, onko tilanne ohje-, tarkistus- vai pysähtymistilanne."
      description="Jeesitiimin peruslinja on käytännöllinen: jos data on turvassa, aloita ohjeesta. Jos data voi kadota, älä kokeile sokkona."
      sections={[
        {
          title: "1. Itseohje",
          body: "Kun kone on vain hidas, levytila on vähissä tai yksittäinen ohjelma jumittaa, turvallinen ohje voi riittää. Tavoite on tehdä pieniä tarkistuksia ilman massapoistoja, resetointia tai arvaamista.",
          link: {
            label: "Lue oppaat",
            to: "/articles",
          },
        },
        {
          title: "2. Tarkistus",
          body: "Jos et tiedä, johtuuko ongelma ohjelmistosta, levystä, päivityksestä tai käyttäjäprofiilista, tilanne kannattaa ensin rajata. Tässä vaiheessa ei vielä tehdä raskaita korjauksia.",
        },
        {
          title: "Mitä palvelu voi olla",
          body: "Apu voi olla kevyt etäapu, perus huolto- tai selvityscase tai datariskin arvio. Kevyt etäapu sopii asetusten, ilmoitusten ja ohjeen läpikäyntiin. Datariskin arvio valitaan, kun tärkeät tiedot voivat olla vaarassa.",
        },
        {
          title: "Etäapu sovitusti",
          body: "Kevyessä tarkistuksessa etäapu voi olla järkevä tapa katsoa asetuksia, virheilmoituksia tai seuraavaa turvallista askelta yhdessä. Se sovitaan erikseen, ja asiakas on mukana koko yhteyden ajan.",
        },
        {
          title: "Case-hinta ennen työtä",
          body: "Jeesitiimi ei käytä ensimmäisessä mallissa avointa tuntiveloitusta. Ensimmäinen arvio tehdään viestin perusteella, ja jos apu jatkuu, hinta sovitaan ennen työtä. Lisätyötä ei tehdä automaattisesti.",
        },
        {
          title: "Paikan päällä vain sovitusti",
          body: "Fyysinen apu, laitteen tuonti, nouto ja kotikäynti ovat alkuvaiheessa mahdollisia vain sovitusti. Matka, nouto ja kotikäynti arvioidaan tapauskohtaisesti ennen kuin niistä syntyy kustannuksia.",
        },
        {
          title: "3. Pysähdy datariskissä",
          body: "Jos tiedostoja katoaa, levy pitää outoa ääntä, BitLocker kysyy avainta, Windows ei käynnisty tai kone ehdottaa palautusta, tärkeintä on varmistaa data ennen korjaamista.",
          link: {
            label: "Katso yhteysohje",
            to: "/contact",
          },
        },
        {
          title: "Mitä ei tehdä ensimmäisenä",
          body: "Ensimmäinen askel ei ole uudelleenasennus, resetointi, levyn korjausohjelma tai satunnaisten isojen kansioiden poistaminen. Ne voivat olla oikeita ratkaisuja vasta, kun varmuuskopio ja riskit on katsottu.",
        },
      ]}
      actionLabel="Ota yhteyttä"
      actionTo="/contact"
    />
  );
}
