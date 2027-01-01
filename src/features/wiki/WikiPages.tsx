import type { Page } from "../../lib/catalog";
import type { Lang } from "../../config/site";
import {
  wikiIndexPath,
  wikiLabels,
  wikiLevelLabels,
  wikiLevels,
  wikiPath,
  wikiTopics,
  type WikiLevel,
  type WikiTopicId,
} from "../../config/wiki";
import type { WikiEntry } from "../../content/wiki-schema";
import { lessonConcepts } from "../../content/glossary-data";

type WikiPage = Page & { wiki: WikiEntry };

export function isWikiConcept(p: Page): p is WikiPage {
  return p.type === "wiki-concept" && Boolean(p.wiki);
}

function initialOf(title: string) {
  const first = title.charAt(0).toUpperCase();
  return /[A-ZÅÄÖ]/.test(first) ? first : "#";
}

/**
 * The index is rendered on the server so the whole catalogue is readable and
 * linkable without JavaScript. Client-side filtering only narrows this list.
 */
export function WikiIndex({ p, pages }: { p: Page; pages: Page[] }) {
  const lang: Lang = p.lang;
  const t = wikiLabels[lang];
  const concepts = pages.filter(isWikiConcept).filter((x) => x.lang === lang);
  concepts.sort((a, b) => a.title.localeCompare(b.title, lang));

  const byLetter = new Map<string, WikiPage[]>();
  for (const concept of concepts) {
    const letter = initialOf(concept.title);
    byLetter.set(letter, [...(byLetter.get(letter) ?? []), concept]);
  }
  const letters = [...byLetter.keys()].sort((a, b) => a.localeCompare(b, lang));

  const byTopic = new Map<WikiTopicId, WikiPage[]>();
  for (const concept of concepts)
    for (const topic of concept.wiki.topics)
      byTopic.set(topic, [...(byTopic.get(topic) ?? []), concept]);

  const byLevel = new Map<WikiLevel, WikiPage[]>();
  for (const concept of concepts)
    byLevel.set(concept.wiki.level, [...(byLevel.get(concept.wiki.level) ?? []), concept]);

  const total = concepts.length;

  return (
    <div className="wrap section">
      <nav className="wiki-breadcrumb" aria-label={t.index}>
        <a href={lang === "fi" ? "/" : "/en/"}>{lang === "fi" ? "Etusivu" : "Home"}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{t.index}</span>
      </nav>
      {/* Two columns on wide screens: the intro keeps its reading measure while
          the search fills the space that would otherwise sit empty. */}
      <div className="wiki-intro">
        <div className="wiki-intro-copy">
          <h1>{t.indexTitle}</h1>
          <p className="lead">{t.indexLead}</p>
          <p className="wiki-total">
            <strong>{total}</strong> {t.count} · FI / EN
          </p>
        </div>

        <form className="wiki-filter" role="search" data-wiki-filter="">
          <label htmlFor="wiki-query">{t.search}</label>
          <input
            id="wiki-query"
            name="q"
            type="search"
            autoComplete="off"
            maxLength={80}
            placeholder={t.searchPlaceholder}
          />
          <p role="status" className="wiki-count" data-wiki-count="" />
        </form>
      </div>
      <noscript>
        <p>
          {lang === "fi"
            ? "Suodatus vaatii JavaScriptin. Kaikki käsitteet löytyvät alla olevista hakemistoista."
            : "Filtering requires JavaScript. Every concept is listed in the indexes below."}
        </p>
      </noscript>

      <section className="wiki-section" aria-labelledby="wiki-letters">
        <h2 id="wiki-letters">{t.letters}</h2>
        <ul className="wiki-letters">
          {letters.map((letter) => (
            <li key={letter}>
              <a href={"#letter-" + encodeURIComponent(letter)}>{letter}</a>
            </li>
          ))}
        </ul>
        {letters.map((letter) => (
          <div key={letter} className="wiki-letter-group" id={"letter-" + encodeURIComponent(letter)}>
            <h3>{letter}</h3>
            <ul className="wiki-list">
              {byLetter.get(letter)!.map((concept) => (
                <li key={concept.path} data-wiki-item="" data-search={searchText(concept)}>
                  <a href={concept.path}>
                    <strong>{concept.title}</strong>
                    <span className="wiki-summary">{concept.description}</span>
                  </a>
                  <span className="wiki-level">{wikiLevelLabels[concept.wiki.level][lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="wiki-section" aria-labelledby="wiki-topics">
        <h2 id="wiki-topics">{t.topics}</h2>
        <div className="wiki-topics">
          {wikiTopics.filter((topic) => byTopic.has(topic.id)).map((topic) => (
            <div key={topic.id} className="wiki-topic" id={"topic-" + topic.id}>
              <h3>{topic[lang]}</h3>
              <ul className="wiki-list">
                {byTopic.get(topic.id)!.map((concept) => (
                  <li key={concept.path}>
                    <a href={concept.path}>{concept.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wiki-section" aria-labelledby="wiki-levels">
        <h2 id="wiki-levels">{t.levels}</h2>
        <div className="wiki-levels">
          {wikiLevels.map((level) => (
            <div key={level} className="wiki-level-group">
              <h3>{wikiLevelLabels[level][lang]}</h3>
              <ul className="wiki-list">
                {(byLevel.get(level) ?? []).map((concept) => (
                  <li key={concept.path}>
                    <a href={concept.path}>{concept.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function searchText(p: WikiPage) {
  return [p.title, p.description, ...p.wiki.synonyms, ...p.wiki.topics].join(" ").toLowerCase();
}

export function WikiArticle({ p, pages }: { p: WikiPage; pages: Page[] }) {
  const lang: Lang = p.lang;
  const t = wikiLabels[lang];
  const fi = lang === "fi";
  const entry = p.wiki;
  const related = entry.related
    .map((id) => pages.find((x) => isWikiConcept(x) && x.lang === lang && x.wiki.slug === id))
    .filter((x): x is WikiPage => Boolean(x));
  const sameTopic = pages
    .filter(isWikiConcept)
    .filter(
      (x) =>
        x.lang === lang &&
        x.path !== p.path &&
        x.wiki.topics.some((topic) => entry.topics.includes(topic)),
    )
    .slice(0, 4);
  const lessons = pages.filter(
    (x) => x.type === "lesson" && x.lang === lang && lessonMentions(x, entry.slug),
  );
  const guides = entry.guides
    .map((path) => pages.find((x) => x.type === "article" && x.path === path))
    .filter((x): x is Page => Boolean(x));

  return (
    <div className="wrap section wiki-article">
      <nav className="wiki-breadcrumb" aria-label={t.index}>
        <a href={lang === "fi" ? "/" : "/en/"}>{fi ? "Etusivu" : "Home"}</a>
        <span aria-hidden="true">/</span>
        <a href={wikiIndexPath(lang)}>{t.index}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{p.title}</span>
      </nav>

      <article>
        <p className="eyebrow">
          {t.termOf} · {wikiLevelLabels[entry.level][lang]}
        </p>
        <h1>{p.title}</h1>
        <p className="lead">{entry.summary}</p>

        <dl className="wiki-meta">
          <div>
            <dt>{t.topics}</dt>
            <dd>
              {entry.topics.map((id) => {
                const topic = wikiTopics.find((x) => x.id === id)!;
                return (
                  <a key={id} href={wikiIndexPath(lang) + "#topic-" + id}>
                    {topic[lang]}
                  </a>
                );
              })}
            </dd>
          </div>
          {entry.synonyms.length > 0 && (
            <div>
              <dt>{t.synonyms}</dt>
              <dd>{entry.synonyms.join(" · ")}</dd>
            </div>
          )}
          <div>
            <dt>{t.reviewed}</dt>
            <dd>
              <time dateTime={entry.reviewedAt}>{entry.reviewedAt.slice(0, 10)}</time> ·{" "}
              {p.minutes} {t.readingTime} · {entry.headings.length} {t.sections}
            </dd>
          </div>
        </dl>

        {entry.headings.length > 2 && (
          <nav className="wiki-toc" aria-labelledby="wiki-toc-heading">
            <h2 id="wiki-toc-heading">{t.contents}</h2>
            <ol>
              {entry.headings.map((heading) => (
                <li key={heading.id} className={"toc-depth-" + heading.depth}>
                  <a href={"#" + heading.id}>{heading.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="rich" dangerouslySetInnerHTML={{ __html: p.html ?? "" }} />

        {related.length > 0 && (
          <section className="wiki-related" aria-labelledby="wiki-related-heading">
            <h2 id="wiki-related-heading">{t.related}</h2>
            <ul>
              {related.map((item) => (
                <li key={item.path}>
                  <a href={item.path}>{item.title}</a>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(guides.length > 0 || lessons.length > 0) && (
          <section className="wiki-courses" aria-labelledby="wiki-courses-heading">
            <h2 id="wiki-courses-heading">{t.courses}</h2>
            <ul>
              {guides.map((guide) => (
                <li key={guide.path}>
                  <a href={guide.path}>{guide.title}</a>
                  <span>{fi ? "Opas" : "Guide"}</span>
                </li>
              ))}
              {lessons.slice(0, 6).map((lesson) => (
                <li key={lesson.path}>
                  <a href={lesson.path}>{lesson.title}</a>
                  <span>{lesson.course?.[lang][1] ?? t.freeCourse}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="wiki-sources" aria-labelledby="wiki-sources-heading">
          <h2 id="wiki-sources-heading">{t.sources}</h2>
          <ul>
            {entry.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noreferrer noopener" target="_blank">
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="actions">
          <a href={wikiIndexPath(lang)}>← {t.back}</a>
        </div>
      </article>

      {sameTopic.length > 0 && (
        <aside className="wiki-more">
          <h2>{fi ? "Samasta aiheesta" : "More on this topic"}</h2>
          <ul>
            {sameTopic.map((item) => (
              <li key={item.path}>
                <a href={item.path}>{item.title}</a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}

/**
 * A lesson belongs to a concept when the lesson's verified concept map names a
 * glossary term whose id matches the wiki concept. This reuses the existing
 * the verified lesson links instead of duplicating them in wiki frontmatter.
 */
function lessonMentions(page: Page, slug: string) {
  const conceptNames = lessonConceptIds(page.key);
  return conceptNames.includes(slug);
}

let conceptCache: Map<string, string[]> | null = null;
function lessonConceptIds(lessonId: string) {
  if (!conceptCache) {
    conceptCache = new Map();
    for (const [id, names] of Object.entries(lessonConcepts)) {
      conceptCache.set(
        id,
        names.map((name) => name.toLowerCase().replaceAll(" ", "-")),
      );
    }
  }
  return conceptCache.get(lessonId) ?? [];
}

export { wikiPath };
