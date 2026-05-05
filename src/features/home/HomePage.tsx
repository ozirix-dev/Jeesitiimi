import { Link } from "react-router-dom";
import { getFeaturedArticle, getLatestArticles } from "@/lib/content";
import { formatLongDate } from "@/lib/format";

export function HomePage() {
  const featured = getFeaturedArticle();
  const latestArticles = getLatestArticles(2);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-card">
            <p className="eyebrow">Jeesitiimi</p>
            <h1>Selkeä perusrunko sisällölle, buildille ja julkaisulle.</h1>
            <p className="hero-card__lead">
              Tämä ensimmäinen versio rakentaa vain olennaisen: etusivun, artikkelilistan, yksittäiset kirjoitukset ja
              markdown-pohjaisen sisältöketjun.
            </p>
            <div className="tag-list" aria-label="Jeesitiimin tekninen baseline">
              <span>Vite + React + TypeScript</span>
              <span>Markdown + frontmatter</span>
              <span>Cloudflare Pages -kelpoinen build</span>
            </div>
            <div className="hero-actions">
              <Link to="/articles">Avaa artikkelit</Link>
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
                <Link to={featured.routePath}>Lue artikkeli</Link>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Uusimmat</p>
              <h2>Julkaisut näkyvät heti etusivulla.</h2>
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
