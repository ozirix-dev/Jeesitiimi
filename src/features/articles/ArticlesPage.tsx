import { Link } from "react-router-dom";
import { getLatestArticles } from "@/lib/content";
import { formatLongDate } from "@/lib/format";

export function ArticlesPage() {
  const articles = getLatestArticles();

  return (
    <section className="page-section page-section--articles-hero">
      <div className="container container--narrow">
        <div className="page-intro">
          <p className="eyebrow">Oppaat</p>
          <h1>Tietokonehuollon ohjeet yhdessä paikassa.</h1>
          <p className="page-intro__description">
            Aloita pienistä turvallisista tarkistuksista. Jos tiedot voivat olla vaarassa, pysähdy ennen raskaita
            korjausyrityksiä.
          </p>
        </div>

        <div className="post-list">
          {articles.map((article) => (
            <article key={article.slug} className="post-list__item">
              <p className="post-card__meta">
                {formatLongDate(article.publishedAt)} · {article.readingTimeMinutes} min · {article.tags.join(" · ")}
              </p>
              <h2>
                <Link to={article.routePath}>{article.title}</Link>
              </h2>
              <p>{article.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
