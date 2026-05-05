import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getSiteContent } from "@/lib/content";
import { formatLongDate } from "@/lib/format";
import { searchArticles } from "@/lib/search";

const articles = getSiteContent().articles;

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const deferredQuery = useDeferredValue(query);
  const trimmedQuery = deferredQuery.trim();
  const results = useMemo(() => searchArticles(articles, trimmedQuery), [trimmedQuery]);

  useEffect(() => {
    if (!trimmedQuery) {
      setSearchParams({}, { replace: true });
      return;
    }

    setSearchParams({ q: trimmedQuery }, { replace: true });
  }, [trimmedQuery, setSearchParams]);

  return (
    <section className="page-section">
      <div className="container container--narrow search-page">
        <div className="page-intro">
          <p className="eyebrow">Haku</p>
          <h1>Hae tietokonehuollon oppaista.</h1>
          <p className="page-intro__description">
            Etsi ohjeita hitaaseen koneeseen, levytilaan, varmuuskopioihin ja tilanteisiin, joissa kannattaa pysähtyä.
          </p>
        </div>

        <label className="search-form" htmlFor="site-search">
          <span>Hae oppaita</span>
          <input
            id="site-search"
            name="q"
            type="search"
            value={query}
            aria-label="Hae esimerkiksi Windowsista, varmuuskopioista tai perushuollosta"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        {trimmedQuery ? (
          <div className="search-results">
            <p className="search-results__meta">
              {results.length} osumaa haulle <strong>{trimmedQuery}</strong>
            </p>

            {results.length > 0 ? (
              <div className="search-results__list">
                {results.map((article) => (
                  <article key={article.slug} className="search-result">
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
            ) : (
              <div className="empty-state">
                <h2>Ei osumia vielä.</h2>
                <p>Kokeile lyhyempää hakusanaa tai selaa oppaita aiheen mukaan.</p>
                <Link to="/articles">Selaa oppaat</Link>
              </div>
            )}
          </div>
        ) : (
          <p className="search-results__meta">Kirjoita hakusana nähdäksesi osumat julkaistuista oppaista.</p>
        )}
      </div>
    </section>
  );
}
