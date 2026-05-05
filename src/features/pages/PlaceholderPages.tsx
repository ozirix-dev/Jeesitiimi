import { Link } from "react-router-dom";

type InfoPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: Array<{
    title: string;
    body: string;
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
      title="Jeesitiimi tekee tietokonehuollosta ymmärrettävää."
      description="Jeesitiimi on julkaisu- ja palvelupinta, joka kokoaa käytännön oppaita Windows-koneiden huoltoon, ylläpitoon ja ongelmien selvittämiseen."
      sections={[
        {
          title: "Mitä julkaisemme",
          body: "Kirjoitamme ohjeita, tarkistuslistoja ja tausta-artikkeleita tilanteisiin, joissa tietokone hidastuu, levytila loppuu, päivitykset jumittavat tai käyttäjä tarvitsee selkeän seuraavan askeleen.",
        },
        {
          title: "Miten lähestymme huoltoa",
          body: "Lähtökohta on rauhallinen perustarkistus: tiedostot, varmuuskopiot, tietoturva, päivitykset, tallennustila ja laitteen kunto katsotaan ennen kuin tehdään raskaampia korjauksia.",
        },
      ]}
      actionLabel="Selaa oppaat"
    />
  );
}

export function ContactPage() {
  return (
    <InfoPage
      eyebrow="Yhteys"
      title="Ota yhteyttä tietokonehuollon asiassa."
      description="Kerro lyhyesti, mikä laitteessa oireilee, milloin ongelma alkoi ja onko tärkeistä tiedostoista olemassa varmuuskopio."
      sections={[
        {
          title: "Mitä kannattaa kertoa",
          body: "Hyvä alkuviesti sisältää laitteen mallin, Windows-version jos se on tiedossa, näkyvän virheilmoituksen ja tiedon siitä, käynnistyykö kone normaalisti.",
        },
        {
          title: "Mitä emme tee sokkona",
          body: "Emme suosittele poistamaan tiedostoja, palauttamaan konetta tai asentamaan järjestelmää uudelleen ennen kuin tärkeät tiedot ja laitteen kunto on tarkistettu.",
        },
      ]}
      actionLabel="Lue ensin oppaat"
    />
  );
}
