import { Link, useParams } from "react-router-dom";
import { getArticleBySlug, getLatestArticles } from "@/lib/content";
import { formatLongDate } from "@/lib/format";
import { NotFoundPage } from "@/features/system/NotFoundPage";

export function ArticlePage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const moreArticles = getLatestArticles(3).filter((entry) => entry.slug !== article.slug);

  return (
    <>
      <article className="article-page">
        <div className="container container--narrow">
          <div className="article-breadcrumbs">
            <Link to="/">Etusivu</Link>
            <span>/</span>
            <Link to="/articles">Artikkelit</Link>
          </div>
          <header className="article-header">
            <p className="eyebrow">Artikkeli</p>
            <h1>{article.title}</h1>
            <p className="article-excerpt">{article.excerpt}</p>
            <div className="article-meta">
              <span>{formatLongDate(article.publishedAt)}</span>
              <span>{article.readingTimeMinutes} min lukuaika</span>
              <span>{article.author}</span>
            </div>
          </header>

          <div className="article-layout rich-text" dangerouslySetInnerHTML={{ __html: article.bodyHtml }} />
        </div>
      </article>

      {moreArticles.length > 0 ? (
        <section className="page-section page-section--muted">
          <div className="container container--narrow">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Seuraavaksi</p>
                <h2>Muut artikkelit</h2>
              </div>
            </div>
            <div className="post-grid">
              {moreArticles.map((entry) => (
                <article key={entry.slug} className="post-card">
                  <p className="post-card__meta">{formatLongDate(entry.publishedAt)}</p>
                  <h3>
                    <Link to={entry.routePath}>{entry.title}</Link>
                  </h3>
                  <p>{entry.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
