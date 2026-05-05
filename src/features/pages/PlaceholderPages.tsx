import { Link } from "react-router-dom";

type InfoPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: Array<{
    title: string;
    body: string;
    bullets?: string[];
  }>;
  actionLabel: string;
};

function InfoPage({ eyebrow, title, description, sections, actionLabel }: InfoPageProps) {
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
            </section>
          ))}
          <div className="hero-actions">
            <Link to="/articles">{actionLabel}</Link>
          </div>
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
      title="Pyydä apua, kun riski tai epävarmuus kasvaa."
      description="Kaikkiin pikkujuttuihin ei tarvita huoltoa. Jos data voi olla vaarassa tai et tiedä mitä on turvallista tehdä seuraavaksi, apua kannattaa pyytää ajoissa."
      sections={[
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
          title: "Milloin aloita oppaista",
          body: "Jos kyse on hitaudesta, täydestä levystä tai yksittäisestä jumista eikä tärkeä data ole vaarassa, aloita ohjeista ja tee vain turvalliset tarkistukset.",
        },
        {
          title: "Mitä emme tee sokkona",
          body: "Emme suosittele resetointia, uudelleenasennusta, levykorjausta tai tiedostojen massapoistoa ennen kuin tiedot ja laitteen tila on arvioitu.",
        },
      ]}
      actionLabel="Lue ensin ohjeet"
    />
  );
}
