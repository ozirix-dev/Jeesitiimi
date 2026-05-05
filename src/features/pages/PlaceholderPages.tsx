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
      title="Jeesitiimi auttaa etenemään rauhassa."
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
      title="Lähetä vain se tieto, joka tarvitaan tilanteen arviointiin."
      description="Tietokoneongelma voi sisältää henkilökohtaisia tiedostoja, kuvakaappauksia, sarjanumeroita ja virheilmoituksia. Siksi ensimmäinen yhteydenotto pidetään kevyenä ja turvallisena."
      sections={[
        {
          title: "Mitä voit lähettää",
          body: "Voit kertoa mitä kone tekee, milloin ongelma alkoi, käynnistyykö Windows, onko varmuuskopio olemassa ja näkyykö jokin virheilmoitus. Yleiskuva riittää alkuun.",
        },
        {
          title: "Mitä ei pidä lähettää",
          body: "Älä lähetä salasanoja, BitLocker-avaimia, palautuskoodeja, henkilötunnuksia, maksutietoja, kokonaisia asiakirjoja tai kuvia, joissa näkyy yksityisiä tiedostoja. Jos epäilet levyvikaa tai katoavia tiedostoja, kerro siitä ennen kuin teet uusia kokeiluja.",
        },
        {
          title: "Liitteet ja kuvakaappaukset",
          body: "Lähetä liite vain, jos se auttaa selvästi ja voit rajata siitä pois yksityisen sisällön. Virheilmoituksen teksti riittää usein paremmin kuin koko ruudun kuva.",
        },
        {
          title: "Ensimmäinen versio toimii sähköpostilla",
          body: "Jeesitiimi ei kerää tietoja yhteyslomakkeella eikä pidä asiakasrekisteriä sivustolla tässä vaiheessa. Sähköposti riittää alkuarvioon, ja tarkempi käsittely sovitaan erikseen tilanteen mukaan.",
        },
        {
          title: "Säilytys ja jatkokäsittely",
          body: "Ensimmäinen viesti käsitellään vain tilanteen arviointia varten. Jos apu jatkuu, sovitaan erikseen mitä tietoja tarvitaan, miten liitteitä käsitellään ja milloin tarpeeton aineisto poistetaan.",
        },
        {
          title: "Yhteydenotto tietosuoja-asioissa",
          body: "Tietosuoja- tai poistopyynnön voi aloittaa samasta huolto-osoitteesta. Kerro pyyntö sanallisesti, mutta älä liitä viestiin salasanoja, palautusavaimia tai tarpeettomia henkilötietoja.",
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
      description="Jeesitiimin peruslinja on rauhallinen: jos data on turvassa, aloita ohjeesta. Jos data voi kadota, älä kokeile sokkona."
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
