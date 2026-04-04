import { Link } from "react-router-dom";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  status: string;
  nextContent: string;
};

function PlaceholderPage({ eyebrow, title, description, status, nextContent }: PlaceholderPageProps) {
  return (
    <section className="page-section">
      <div className="container container--narrow">
        <div className="page-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-intro__description">{description}</p>
        </div>

        <div className="article-layout">
          <h2>Tila</h2>
          <p>{status}</p>
          <h2>Mitä tähän tulee</h2>
          <p>{nextContent}</p>
          <div className="hero-actions">
            <Link to="/articles">Selaa artikkelit</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <PlaceholderPage
      eyebrow="Meista"
      title="Meista"
      description="Tama sivu varaa blogityylisen paikan lyhyelle taustalle, julkaisutavan ajatukselle ja sivuston suunnalle."
      status="Sisalto on viela placeholder-tasolla, jotta sivuston perusrakenne on valmis ennen varsinaista tekstisisaltoa."
      nextContent="Tahan voidaan lisata myohemmin lyhyt esittely Jeesitiimista, tapa tehda julkaisuja ja syyt sille, miksi runko pidetaan pienenä."
    />
  );
}

export function ContactPage() {
  return (
    <PlaceholderPage
      eyebrow="Yhteys"
      title="Yhteys"
      description="Tama sivu varaa blogityylisen paikan yhteystiedoille, yhteydenottotavalle ja mahdolliselle palautekanavalle."
      status="Tama on viela tarkoituksella kevyt placeholder ilman varsinaisia yhteystietoja."
      nextContent="Myohemmin tahan voidaan lisata sahkoposti, yhteydenottotapa tai muu selkea tapa ottaa yhteytta ilman raskasta lomakeratkaisua."
    />
  );
}
