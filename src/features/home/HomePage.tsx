import type { Page } from "../../lib/catalog";
import { paths, labels } from "../../config/site";
import { GuideLinks } from "../articles/ArticlesPage";
export function HomePage({ p, pages }: { p: Page; pages: Page[] }) {
  const fi = p.lang === "fi",
    url = paths[p.lang],
    home = p.type === "home";
  const courses = pages.filter((x) => x.type === "course" && x.lang === p.lang);
  return (
    <>
      {home && (
        <section className="hero">
          <div className="wrap intro">
            <div>
              <p className="eyebrow">{fi ? "Maksuton oppimisympäristö" : "Free learning space"}</p>
              <h1>
                {fi ? "Opi tekemään" : "Learn by"} <em>{fi ? "itse." : "doing."}</em>
              </h1>
              <p className="lead">
                {fi
                  ? "Rakenna oma verkkosivu ja julkaise se. Selkeät ohjeet vievät sinut Windowsin perusteista Gitiin, GitHubiin ja Cloudflareen."
                  : "Build a website and put it online. Follow practical steps from Windows basics to Git, GitHub and Cloudflare."}
              </p>
              <div className="actions">
                <a className="primary" href="#courses">
                  {fi ? "Tutustu kursseihin" : "Explore courses"} <span aria-hidden="true">↓</span>
                </a>
                <a href={url.guides}>
                  {fi ? "Selaa oppaita" : "Browse guides"} <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <img className="art" src="/desk.svg" alt="" width="580" height="395" />
          </div>
        </section>
      )}
      <div className="wrap section" id="courses">
        <div className="section-title">
          {home ? <h2>{fi ? "Valitse kurssi" : "Pick a course"}</h2> : <h1>{labels[p.lang].courses}</h1>}
          <a href={url.start}>{labels[p.lang].start} →</a>
        </div>
        {pages
          .filter((x) => x.type === "lesson" && x.lang === p.lang)
          .map((x) => (
            <a hidden key={x.key} className="resume" data-resume={x.key} href={x.path}>
              {fi ? "Jatka" : "Resume"} · {x.title} →
            </a>
          ))}
        {!courses.length && (
          <p>
            English courses are being prepared.{" "}
            <a href="/kurssit" hrefLang="fi">
              View courses in Finnish →
            </a>
          </p>
        )}
        <div className="cards">
          {courses.map((x) => (
            <a className={"course " + x.key} key={x.path} href={x.path}>
              <div className="thumb">
                <img src={"/" + x.key + ".svg"} width="170" height="165" alt="" />
              </div>
              <div className="copy">
                <small>
                  {x.key === "local" ? (fi ? "Alkeet" : "Beginner") : fi ? "Jatkotaso" : "Intermediate"} ·{" "}
                  {x.course!.order.length} {fi ? "jaksoa" : "lessons"}
                </small>
                {home ? <h3>{x.title}</h3> : <h2>{x.title}</h2>}
                <p>{x.description}</p>
                <strong>
                  {x.course!.tech} <span aria-hidden="true">→</span>
                </strong>
              </div>
            </a>
          ))}
        </div>
        {!home && courses.length > 0 && (
          <p>
            {fi
              ? "Voit aloittaa mistä kurssista tahansa. Et tarvitse Jeesitiimi-tiliä."
              : "Each course stands on its own. No Jeesitiimi account required."}
          </p>
        )}
      </div>
      {home && (
        <div className="wrap section">
          <div className="section-title">
            <h2>{fi ? "Käytännön oppaita" : "Practical guides"}</h2>
            <a href={url.guides}>{fi ? "Kaikki oppaat" : "All guides"} →</a>
          </div>
          <GuideLinks items={pages.filter((a) => a.lang === p.lang && a.type === "article").slice(0, 4)} />
        </div>
      )}
    </>
  );
}
