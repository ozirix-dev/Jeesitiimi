import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getArticleBySlug, getLatestArticles } from "@/lib/content";
import { formatLongDate } from "@/lib/format";
import { NotFoundPage } from "@/features/system/NotFoundPage";

function getSpeechText(bodyHtml: string): string {
  const [htmlBeforeSources] = bodyHtml.split(/<h[1-6][^>]*>\s*Lähteet ja linkit\s*<\/h[1-6]>/i);

  return htmlBeforeSources
    .replace(/<br\s*\/?>/gi, ", ")
    .replace(/<\/h[1-6]>/gi, ", ")
    .replace(/<\/p>/gi, ". ")
    .replace(/<\/li>/gi, ". ")
    .replace(/<\/tr>/gi, ". ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\bhttps?:\/\/\S+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [speechStatus, setSpeechStatus] = useState<"idle" | "speaking">("idle");
  const speechAvailable =
    typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const speechText = article ? getSpeechText(article.bodyHtml) : "";

  useEffect(() => {
    return () => {
      if (speechAvailable) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechAvailable, slug]);

  if (!article) {
    return <NotFoundPage />;
  }

  const moreArticles = getLatestArticles(3).filter((entry) => entry.slug !== article.slug);

  function handleSpeak() {
    if (!speechAvailable || !speechText) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = "fi-FI";
    utterance.rate = 0.95;
    utterance.onend = () => {
      utteranceRef.current = null;
      setSpeechStatus("idle");
    };
    utterance.onerror = () => {
      utteranceRef.current = null;
      setSpeechStatus("idle");
    };

    utteranceRef.current = utterance;
    setSpeechStatus("speaking");
    window.speechSynthesis.speak(utterance);
  }

  function handleStop() {
    if (!speechAvailable) {
      return;
    }

    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setSpeechStatus("idle");
  }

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
            <div className="article-audio">
              <div className="article-audio__actions">
                <button
                  type="button"
                  className="article-audio__button article-audio__button--primary"
                  onClick={handleSpeak}
                  disabled={!speechAvailable || speechStatus === "speaking" || !speechText}
                >
                  <span>Kuuntele artikkeli</span>
                  <span className="article-audio__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 9.5v5h3.6l4.4 4V5.5l-4.4 4z" />
                      <path d="M16.2 9.2a4 4 0 0 1 0 5.6" />
                      <path d="M18.8 6.8a7.4 7.4 0 0 1 0 10.4" />
                    </svg>
                  </span>
                </button>
                <button
                  type="button"
                  className="article-audio__button"
                  onClick={handleStop}
                  disabled={!speechAvailable || speechStatus !== "speaking"}
                >
                  Lopeta kuuntelu
                </button>
              </div>
              <p className="article-audio__note">
                {speechAvailable
                  ? "Puhetoisto lukee artikkelin sisällön ilman lähdeluettelon URL-listaa."
                  : "Selaimesi ei tue artikkelin puhetoistoa."}
              </p>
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
