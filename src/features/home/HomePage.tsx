import { Link } from "react-router-dom";
import { getFeaturedArticle, getLatestArticles } from "@/lib/content";
import { formatLongDate } from "@/lib/format";

const startPaths = [
  {
    level: "Vihreä",
    tone: "green",
    title: "Kone on hidas",
    description: "Aloita turvallisista tarkistuksista: levytila, päivitykset, selain ja käynnistyvät ohjelmat.",
    to: "/articles/mita-voit-kokeilla-itse-kun-windows-kone-on-hidas",
  },
  {
    level: "Keltainen",
    tone: "yellow",
    title: "Levytila loppuu",
    description: "Vapauta tilaa harkiten. Älä poista isoja kansioita sokkona, jos et tiedä mitä ne sisältävät.",
    to: "/articles/levytila-loppuu-mita-voi-poistaa-ja-mita-ei",
  },
  {
    level: "Punainen",
    tone: "red",
    title: "Tiedot voivat olla vaarassa",
    description: "Pysähdy ennen korjaamista, jos tiedostoja katoaa, levy oireilee tai Windows ehdottaa palautusta.",
    to: "/articles/milloin-tietokoneen-kanssa-pitaa-pysahtya",
  },
] as const;

const heroTags = [
  {
    label: "Ohjeet pieniin ongelmiin",
    to: "/articles/pienet-windows-ongelmat-mista-aloittaa",
  },
  {
    label: "Varmistus ennen riskiä",
    to: "/articles/varmuuskopio-ulkoiselle-levylle-ennen-huoltoa",
  },
  {
    label: "Ei sokkona korjaamista",
    to: "/articles/milloin-tietokoneen-kanssa-pitaa-pysahtya",
  },
] as const;

export function HomePage() {
  const featured = getFeaturedArticle();
  const latestArticles = getLatestArticles(3);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-card">
            <p className="eyebrow">Jeesitiimi</p>
            <h1>
              <span className="hero-card__title-line">Selkeät ohjeet</span>{" "}
              <span className="hero-card__title-line">Windows-koneen</span>{" "}
              <span className="hero-card__title-line">ongelmiin.</span>
            </h1>
            <p className="hero-card__lead">
              Aloita turvallisista tarkistuksista. Jos tiedot voivat olla vaarassa, pysähdy ennen raskaita
              korjausyrityksiä.
            </p>
            <div className="tag-list" aria-label="Jeesitiimin tietokonehuollon aiheet">
              {heroTags.map((tag) => (
                <Link key={tag.label} to={tag.to}>
                  {tag.label}
                </Link>
              ))}
            </div>
            <div className="hero-actions">
              <Link to="/articles">Katso ohjeet</Link>
            </div>
          </div>

          <div className="hero-side">
            <figure className="hero-media" aria-label="Jeesitiimi.com-brändimuki työpöydällä">
              <img
                src="/images/brand/jeesitiimi-muki-brandi-3.png"
                alt="Jeesitiimi.com-brändimuki työpöydällä"
              />
            </figure>

            {featured ? (
              <article className="feature-card">
                <p className="eyebrow">Nosto</p>
                <p className="feature-card__meta">{formatLongDate(featured.publishedAt)}</p>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <Link to={featured.routePath}>Aloita tarkistus</Link>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      <section className="page-section page-section--muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Mistä aloitan?</p>
              <h2>Valitse tilanne riskin mukaan.</h2>
            </div>
          </div>

          <div className="path-grid" aria-label="Tietokonehuollon aloituspolut">
            {startPaths.map((path) => (
              <Link key={path.title} to={path.to} className={`path-card path-card--${path.tone}`}>
                <span className="path-card__level">{path.level}</span>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <span className="path-card__action">Lue ohje</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--latest">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Uusimmat</p>
              <h2>Uusimmat käytännön oppaat.</h2>
            </div>
          </div>

          <div className="post-grid">
            {latestArticles.map((article) => (
              <article key={article.slug} className="post-card">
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
