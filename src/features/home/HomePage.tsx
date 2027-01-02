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
    {
      id: "maintenance",
      name: fi ? "Palveluiden ylläpito" : "Service operations",
      keys: ["containers", "pipeline", "recovery"],
    },
    { id: "ai", name: fi ? "Tekoäly käytännössä" : "Practical AI", keys: ["ai-basics", "chatgpt-codex"] },
  ]
    .map((track) => ({ ...track, items: courses.filter((c) => track.keys.includes(c.key)) }))
    .filter((track) => track.items.length);
  const projects = tracks.find((track) => track.id === "projects");
  const steps = courses.flatMap((c) => c.course!.order);
  return (
    <>
      {home && (
        <section className="hero">
          <div className="wrap intro">
            <div>
              <p className="eyebrow">
                {fi
                  ? "Maksuttomat IT-kurssit suomeksi ja englanniksi"
                  : "Free IT courses in English and Finnish"}
              </p>
              <h1>
                {fi ? "Opi tekemään" : "Learn by"} <em>{fi ? "itse." : "doing."}</em>
              </h1>
              <p className="lead">
                {fi
                  ? "Tee ensimmäinen verkkosivusi Windowsissa ja julkaise se Cloudflarella. Jatka Git-tiimityöstä ohjelmointiin, testaukseen ja palveluiden ylläpitoon."
                  : "Build your first website on Windows and publish it with Cloudflare. Move from Git teamwork to coding, testing and running services."}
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
                <a href={fi ? "/articles/windows-11-ensiapu" : "/en/guides/windows-11-first-aid"}>
                  {fi ? "Windows 11 -ensiapu" : "Windows 11 first aid"} →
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
        <p className="catalog-summary">
          {courses.length} {fi ? "kurssia" : "courses"} · {steps.length} {fi ? "jaksoa" : "lessons"} ·{" "}
          {fi ? "Ilman kirjautumista" : "No sign-in required"}
          <span hidden data-tally={steps.join(" ")} />
        </p>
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
            {fi ? "Ensimmäiset neljä kurssia" : "First four courses"} ·{" "}
            <a href={url.courses}>{fi ? "Näytä kaikki" : "View all"} →</a>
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
            {track.id === "ai" && (
              <p className="projects-lead">
                {fi
                  ? "Aloita arjen tehtävistä tai siirry suoraan ohjelmointiin. Kummassakin kurssissa on oma lopputyö. Yhdessä ne vievät noin 16 viikkoa kuuden tunnin viikkotahdilla."
                  : "Start with everyday tasks or go straight to programming. Each course has its own final project. Allow about 16 weeks at six hours per week for both."}
              </p>
            )}
            {track.id === "maintenance" && (
              <p className="projects-lead">
                {fi
                  ? "Harjoittele ylläpitäjän päätöksiä omalla koneella. Käynnistä kontti, arvioi julkaisu tai palauta varaukset häiriön jälkeen."
                  : "Practise operations on your own computer. Run a container, assess a release or recover bookings after an incident."}
              </p>
            )}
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
                    <span className="course-progress" hidden data-tally={x.course!.order.join(" ")} />
                    <strong>
                      {x.course!.tech} <span aria-hidden="true">→</span>
                    </strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
        {home && courses.length > 4 && (
          <nav className="more-courses" aria-label={fi ? "Jatkokurssit" : "Advanced courses"}>
            <a className="primary" href={url.courses}>
              {fi ? "Kaikki kurssit" : "All courses"} →
            </a>
            {tracks
              .filter((track) => ["frontend", "projects", "workplace", "maintenance", "ai"].includes(track.id))
              .map((track) => (
                <a key={track.id} href={url.courses + "#" + track.id}>
                  {track.name} →
                </a>
              ))}
          </nav>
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
          {fi && <p><a href="/articles/digiensiapu">Digiensiapu · Valitse laite tai aihe →</a></p>}
          <GuideLinks items={pages.filter((a) => a.lang === p.lang && a.type === "article").slice(0, 4)} />
        </div>
      )}
    </>
  );
}
