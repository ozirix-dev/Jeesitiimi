import { LessonTerms } from "./ArticlesPage";
import { Practice, StartingPoint } from "./Practice";
import { coursePath, paths, labels } from "../../config/site";
import type { Page } from "../../lib/catalog";
export function Reader({ p, pages }: { p: Page; pages: Page[] }) {
  const fi = p.lang === "fi",
    c = p.course,
    url = paths[p.lang],
    t = labels[p.lang];
  const lessons = c ? pages.filter((a) => a.type === "lesson" && a.lang === p.lang && a.course === c) : [];
  const i = lessons.indexOf(p),
    next = lessons[i + 1],
    prev = lessons[i - 1];
  const overview = p.type === "course";
  const list = (
    <ol className="steps" id="steps">
      {lessons.map((a) => (
        <li key={a.key}>
          <a href={a.path} data-step={a.key} aria-current={p === a ? "step" : undefined}>
            {a.title}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <div className={"wrap section " + (i >= 0 ? "layout" : "narrow")}>
      {c && i >= 0 && (
        <aside>
          <a href={coursePath(p.lang, c)}>{c[p.lang][1]}</a>
          {list}
        </aside>
      )}
      <article data-course={c?.id} data-lesson={i >= 0 ? p.key : undefined}>
        <a href={c ? url.courses : url.guides}>← {c ? t.courses : t.guides}</a>
        {i >= 0 && (
          <a href="#steps" className="mobile-list">
            {fi ? "Sisällys" : "Contents"} ↓
          </a>
        )}
        {overview && (
          <img className="course-art" src={"/" + p.key + ".svg"} width="170" height="165" alt="" />
        )}
        <p className="eyebrow">
          {c
            ? i >= 0
              ? (fi ? "Jakso " : "Lesson ") + (i + 1) + " / " + lessons.length
              : c.tech
            : (fi ? "Opas" : "Guide") + " · " + p.minutes + " min"}
        </p>
        <h1>{p.title}</h1>
        <p className="lead">{p.description}</p>
        {i >= 0 && <LessonTerms p={p} />}
        {overview && (
          <>
            <p>
              {c?.id === "local"
                ? fi
                  ? "Tarvitset Windows-tietokoneen ja luvan asentaa VS Coden ja Gitin. Ohjelmointikokemusta tai palvelutilejä ei tarvita. Lopuksi osaat korjata rikkinäisen linkin ja tarkistaa muutoksen historiasta."
                  : "You need Windows and permission to install VS Code and Git. No coding experience or service accounts required. You’ll repair a broken link and verify the change in Git."
                : fi
                  ? "Tarvitset GitHub- ja Cloudflare-tilit ja julkaisuoikeudet. Aloita omalla harjoituksella tai valmiilla esimerkillä. Lopuksi osaat julkaista ja päivittää sivuston ilman omaa verkkotunnusta."
                  : "You need GitHub and Cloudflare accounts and permission to publish. Bring your practice site or use the included example. Publish and update a site without purchasing a domain."}
            </p>
            <StartingPoint p={p} lessons={lessons} />
            <h2>{fi ? "Kurssin sisältö" : "Course outline"}</h2>
            {list}
          </>
        )}
        {p.html && (
          <>
            <div className="tools" hidden>
              <button data-read="">{fi ? "Kuuntele" : "Listen"}</button>
              <button data-stop="" disabled>
                {fi ? "Lopeta" : "Stop"}
              </button>
              <span role="status" />
            </div>
            {p.sample && (
              <a
                className="download"
                href={"data:text/plain;charset=utf-8," + encodeURIComponent(p.sample)}
                download="index.html"
              >
                {fi ? "Lataa esimerkkisivu" : "Download the starter page"} · index.html ↓
              </a>
            )}
            <div className="rich" dangerouslySetInnerHTML={{ __html: p.html }} />
            <Practice p={p} />
          </>
        )}
        {c && (
          <section className="progress" hidden>
            <label>
              <input type="checkbox" id="remember" />{" "}
              {fi ? "Muista eteneminen tässä selaimessa" : "Remember progress in this browser"}
            </label>
            {i >= 0 && (
              <label>
                <input type="checkbox" id="complete" />{" "}
                {fi ? "Tarkistin tulokseni ja osaan tämän" : "I checked my work and can do this"}
              </label>
            )}
            <output />
            <button id="clear" hidden>
              {fi ? "Tyhjennä eteneminen" : "Clear progress"}
            </button>
          </section>
        )}
        {!overview && (
          <div className="actions">
            {prev && <a href={prev.path}>← {fi ? "Edellinen" : "Previous"}</a>}
            {next ? (
              <a className="primary" href={next.path}>
                {next.title} →
              </a>
            ) : (
              <a href={c ? coursePath(p.lang, c) : url.guides}>
                {c ? (fi ? "Palaa kurssiin" : "Back to course") : t.guides} →
              </a>
            )}
            {c?.id === "local" && !next && pages.some((x) => x.lang === p.lang && x.key === "publish") && (
              <a href={pages.find((x) => x.lang === p.lang && x.key === "publish")!.path}>
                {fi ? "Jatka julkaisemiseen" : "Continue to publishing"} →
              </a>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
