import type { Page } from "../../lib/catalog";
import { paths } from "../../config/site";
import { wikiIndexPath, wikiPath } from "../../config/wiki";
import { termById, termId, termIdsByLesson } from "../../content/glossary-data";

export function GuideLinks({ items }: { items: Page[] }) {
  return (
    <div className="guides">
      {items.map((a) => (
        <a href={a.path} key={a.path}>
          <strong>{a.title}</strong>
          <small>{a.minutes} min →</small>
        </a>
      ))}
    </div>
  );
}

export function Library({ p, pages }: { p: Page; pages: Page[] }) {
  const fi = p.lang === "fi";
  const articles = pages.filter((a) => a.type === "article" && a.lang === p.lang);
  const githubGuides = articles.filter((a) => a.tags?.includes("GitHub"));
  const otherGuides = articles.filter((a) => !a.tags?.includes("GitHub"));
  return (
    <section className="wrap section narrow">
      <h1>{p.title}</h1>
      <p className="lead">
        {fi
          ? "Valitse opas GitHubin, tietokoneen tai puhelimen käyttöön. Jos tietoja on vaarassa kadota, pysähdy ennen korjaamista."
          : "Find help with GitHub, computers and phones. If your files are at risk, pause before making changes."}
      </p>
      <p>
        <a href={fi ? "/articles/windows-11-ensiapu" : "/en/guides/windows-11-first-aid"}>
          {fi ? "Windows 11 -ensiapu · 21 kuvaohjetta" : "Windows 11 first aid · 21 illustrated guides"} →
        </a>
      </p>
      {fi && (
        <p>
          <a href="/articles/digiensiapu">Digiensiapu · Puhelimet, Linux, verkkoturva ja tekoäly →</a>
        </p>
      )}
      <a href={paths[p.lang].start}>{fi ? "Mistä aloitan?" : "Where do I start?"} →</a>
      {githubGuides.length > 0 && (
        <section aria-labelledby="github-guides-title">
          <h2 id="github-guides-title">GitHub</h2>
          <GuideLinks items={githubGuides} />
        </section>
      )}
      {otherGuides.length > 0 && (
        <section aria-labelledby="other-guides-title">
          <h2 id="other-guides-title">{fi ? "Muut oppaat" : "Other guides"}</h2>
          <GuideLinks items={otherGuides} />
        </section>
      )}
      {!fi && (
        <p>
          <a href="/articles" hrefLang="fi">
            All guides in Finnish →
          </a>
        </p>
      )}
    </section>
  );
}

export function LessonTerms({ p }: { p: Page }) {
  const fi = p.lang === "fi";
  const items = termIdsByLesson(p.key);
  if (!items.length) return null;
  return (
    <details className="concepts">
      <summary>{fi ? "Jakson sanasto" : "Lesson glossary"}</summary>
      <dl>
        {items.map(({ id, term }) => (
          <div key={id}>
            <dt>
              {fi ? term[1] : term[0]} ·{" "}
              <span lang={fi ? "en" : "fi"}>{fi ? term[0] : term[1]}</span>
            </dt>
            <dd>
              {fi ? term[2] : term[3]}{" "}
              <a className="glossary-more" href={wikiPath(p.lang, id)}>
                {fi ? "Lue lisää" : "Read more"}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <a href={paths[p.lang].glossary}>{fi ? "Koko sanasto" : "Full glossary"} →</a>
    </details>
  );
}

export function Glossary({ p }: { p: Page }) {
  const fi = p.lang === "fi";
  return (
    <article className="wrap section narrow">
      <h1>{p.title}</h1>
      <p className="lead">
        {fi
          ? "Lyhyet määritelmät käsitteille, joita kurssit ja oppaat käyttävät. Jokaisesta käsitteestä on myös laajempi Wiki-artikkeli."
          : "Short definitions for the concepts used in the courses and guides. Each concept also has a longer Wiki article."}
      </p>
      <dl>
        {[...termById].map(([id, term]) => (
          <div key={id} id={id}>
            <dt>
              <span lang="en">{term[0]}</span> · <span lang="fi">{term[1]}</span>
            </dt>
            <dd>
              {fi ? term[2] : term[3]}{" "}
              <a className="glossary-more" href={wikiPath(p.lang, id)}>
                {fi ? "Lue lisää" : "Read more"}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <a href={wikiIndexPath(p.lang)}>{fi ? "Koko Wiki" : "Full Wiki"} →</a>
    </article>
  );
}

export { termId };
