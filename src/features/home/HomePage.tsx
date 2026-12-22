import type { Page } from "../../lib/catalog";
import { paths, labels } from "../../config/site";
import { GuideLinks } from "../articles/ArticlesPage";
export function HomePage({ p, pages }: { p: Page; pages: Page[] }) {
  const fi = p.lang === "fi",
    url = paths[p.lang],
    home = p.type === "home";
  const courses = pages.filter((x) => x.type === "course" && x.lang === p.lang);
  const tracks = [
    { id: "basics", name: fi ? "Ensimmäinen verkkosivu" : "Your first website", keys: ["local", "publish"] },
    { id: "teamwork", name: fi ? "Tiimityö" : "Teamwork", keys: ["team", "review-lab"] },
    { id: "frontend", name: fi ? "Käyttöliittymät" : "Front-end development", keys: ["web", "logic"] },
    {
      id: "operations",
      name: fi ? "Komentorivi ja verkot" : "Shells and networking",
      keys: ["shell", "network"],
    },
    {
      id: "delivery",
      name: fi ? "Testaus ja palvelut" : "Testing and services",
      keys: ["quality", "service"],
    },
    { id: "portfolio", name: fi ? "Lopputyö" : "Capstone", keys: ["project"] },
    {
      id: "projects",
      name: fi ? "Käytännön projektit" : "Hands-on projects",
      keys: ["board", "inventory", "ledger", "routes"],
    },
    { id: "workplace", name: fi ? "Työelämäprojektit" : "Workplace projects", keys: ["shifts", "loans"] },
  ]
    .map((track) => ({ ...track, items: courses.filter((c) => track.keys.includes(c.key)) }))
    .filter((track) => track.items.length);
  const projects = tracks.find((track) => track.id === "projects");
  const firstAdvanced = tracks.find((track) => track.items.some((item) => item.course?.file));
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
                  ? "Tee ensimmäinen verkkosivusi Windowsissa ja julkaise se Cloudflarella. Jatka Git-tiimityöstä ohjelmointiin, testaukseen ja omaan lopputyöhön."
                  : "Build your first website on Windows and publish it with Cloudflare. Move from Git teamwork to coding, testing and a capstone project."}
              </p>
              <div className="actions">
                <a className="primary" href="#courses">
                  {fi ? "Tutustu kursseihin" : "Explore courses"} <span aria-hidden="true">↓</span>
                </a>
                {projects && (
                  <a href={url.courses + "#projects"}>
                    {fi ? "Projektikurssit" : "Project courses"} <span aria-hidden="true">→</span>
                  </a>
                )}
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
        {home ? (
          <p className="track-link">
            <a href={url.courses}>
              {fi ? "Kaikki kurssit" : "All courses"} ({courses.length}) →
            </a>
          </p>
        ) : (
          <nav className="tracks" aria-label={fi ? "Siirry aiheeseen" : "Jump to topic"}>
            {tracks.map((track) => (
              <a key={track.id} href={"#" + track.id}>
                {track.name}
              </a>
            ))}
          </nav>
        )}
        {(home ? [{ id: "featured", name: "", items: courses.slice(0, 4) }] : tracks).map((track) => (
          <div key={track.id} id={track.id} className="track">
            {!home && <h2>{track.name}</h2>}
            {track.id === "workplace" && (
              <p className="projects-lead">
                {fi
                  ? "Rakenna omalla koneellasi toimiva verkkopalvelu. Yhdessä harjoitustiedostossa ovat käyttöliittymä, rajapinta, SQLite ja julkaisutestit."
                  : "Build a working local service. One practice file contains the interface, API, SQLite storage and release checks."}
              </p>
            )}
            {track.id === "projects" && (
              <p className="projects-lead">
                {fi
                  ? "Valitse työ, jonka haluat rakentaa. Jokaisessa projektissa saat aloitustiedoston, ajettavat testit ja malliratkaisun."
                  : "Choose what you want to build. Each project includes a starter file, runnable checks and a reference solution."}
              </p>
            )}
            <div className="cards">
              {track.items.map((x) => (
                <a className={"course " + x.key} key={x.path} href={x.path}>
                  <div className="thumb">
                    <img src={"/" + x.key + ".svg"} width="170" height="165" alt="" />
                  </div>
                  <div className="copy">
                    <small>
                      {x.course!.level[p.lang]} · {x.course!.order.length} {fi ? "jaksoa" : "lessons"}
                    </small>
                    <h3>{x.title}</h3>
                    <p>{x.description}</p>
                    <strong>
                      {x.course!.tech} <span aria-hidden="true">→</span>
                    </strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
        {home && firstAdvanced && courses.length > 4 && (
          <p className="track-link">
            <a className="primary" href={url.courses + "#" + firstAdvanced.id}>
              {fi ? "Jatka ammattilaistason kursseille" : "Explore professional courses"} →
            </a>
          </p>
        )}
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
