import { Link } from "react-router-dom";
import { getLatestArticles } from "@/lib/content";
import { formatLongDate } from "@/lib/format";

const startPaths = [
  {
    level: "Vihreä",
    tone: "green",
    title: "Kone on hidas",
    description: "Aloita perustarkistuksista: käynnistys, levytila, päivitykset ja selain.",
    action: "Katso hitaan koneen ohje",
    to: "/articles/mita-voit-kokeilla-itse-kun-windows-kone-on-hidas",
  },
  {
    level: "Keltainen",
    tone: "yellow",
    title: "Levytila loppuu",
    description: "Vapauta tilaa harkiten. Älä poista isoja kansioita sokkona.",
    action: "Katso levytilan ohje",
    to: "/articles/levytila-loppuu-mita-voi-poistaa-ja-mita-ei",
  },
  {
    level: "Punainen",
    tone: "red",
    title: "Tiedot voivat olla vaarassa",
    description: "Pysähdy, jos tiedostoja katoaa, levy oireilee tai Windows ehdottaa palautusta.",
    action: "Katso milloin pitää pysähtyä",
    to: "/articles/milloin-tietokoneen-kanssa-pitaa-pysahtya",
  },
] as const;

export function HomePage() {
  const latestArticles = getLatestArticles(3);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-panel">
          <div className="hero-intro">
            <p className="eyebrow">Jeesitiimi</p>
            <h1>Aloita tietokoneongelman selvitys oikeasta kohdasta.</h1>
            <p className="hero-intro__lead">
              Valitse lähin tilanne. Ohjeet etenevät vaiheittain: ensin turvalliset tarkistukset, ja jos
              tiedot voivat olla vaarassa, pysähdytään ennen raskaita korjauksia.
            </p>
          </div>

          <div className="hero-risk-grid" aria-label="Tietokonehuollon aloituspolut">
            {startPaths.map((path) => (
              <Link key={path.title} to={path.to} className={`path-card path-card--hero path-card--${path.tone}`}>
                <span className="path-card__level">{path.level}</span>
                <h2>{path.title}</h2>
                <p>{path.description}</p>
                <span className="path-card__action">{path.action}</span>
              </Link>
            ))}
          </div>

          <div className="hero-after">
            <div className="hero-secondary">
              <Link to="/articles" className="hero-secondary__link">
                Näytä kaikki oppaat
              </Link>
              <p>Jos mikään kolmesta tilanteesta ei sovi, selaa koko opaslistaa.</p>
            </div>
            <figure className="hero-support" aria-hidden="true">
              <img src="/images/brand/jeesitiimi-hero-support.svg" alt="" />
            </figure>
          </div>
        </div>
      </section>

      <section className="page-section page-section--latest">
        <div className="container">
          <div className="section-heading section-heading--latest">
            <div>
              <p className="eyebrow">Uusimmat</p>
              <h2>Uusimmat käytännön oppaat.</h2>
            </div>
            <Link to="/articles" className="section-heading__link">
              Näytä kaikki oppaat
            </Link>
          </div>

          <div className="post-grid">
            {latestArticles.map((article) => (
              <article key={article.slug} className="post-card post-card--latest">
                <p className="post-card__meta">
                  {formatLongDate(article.publishedAt)} · {article.readingTimeMinutes} min
                </p>
                <h3>
                  <Link to={article.routePath}>{article.title}</Link>
                </h3>
                <p>{article.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
