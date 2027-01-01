import { Evidence } from "./Evidence";
import { Lab } from "./Lab";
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
  const following = pages.find((x) => x.type === "course" && x.lang === p.lang && x.key === c?.nextCourse);
  const kit = c?.id === "ai-basics" ? "everyday" : c?.id === "chatgpt-codex" ? "codex" : null;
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
        {kit && (
          <div className="kit" data-archive={kit}>
            <a download={`${kit}-${p.lang}.zip`} href={`/assets/ai/${kit}-${p.lang}.zip`}>
              {fi ? "Lataa tehtäväaineisto ja työpohjat (ZIP)" : "Download practice files and worksheets (ZIP)"} ↓
            </a>
            {p.key === "codex-project" && (
              <details>
                <summary>{fi ? "Tarvitsetko toimivan perusversion?" : "Need a working baseline?"}</summary>
                <p>{fi
                  ? "Vertaa vasta oman yrityksen jälkeen. Pura eri kansioon. Lopputyön laajennukset teet itse."
                  : "Compare after your own attempt. Extract separately. Implement the final extensions yourself."}</p>
                <a download={`baseline-${p.lang}.zip`} href={`/assets/ai/baseline-${p.lang}.zip`}>
                  {fi ? "Lataa perusratkaisu (ZIP)" : "Download the baseline solution (ZIP)"} ↓
                </a>
              </details>
            )}
          </div>
        )}
        {p.exercise && c?.file && (
          <div className="kit">
            <a download={c.file} href={"data:text/plain;charset=utf-8," + encodeURIComponent(p.exercise)}>
              {fi ? "Lataa harjoitustiedosto" : "Download exercise file"} · {c.file} ↓
            </a>
            <details>
              <summary>{fi ? "Näytä tiedoston sisältö" : "View file contents"}</summary>
              <pre tabIndex={0}>
                <code>{p.exercise}</code>
              </pre>
            </details>
          </div>
        )}
        {i >= 0 && <LessonTerms p={p} />}
        {overview && (
          <>
            <StartingPoint p={p} lessons={lessons} />
            <h2>{fi ? "Kurssin sisältö" : "Course outline"}</h2>
            {list}
          </>
        )}
        {p.html && (
          <>
            <div className="speech-slot">
              <div className="tools" hidden>
                <button data-read="">{fi ? "Kuuntele" : "Listen"}</button>
                <button data-stop="" disabled>
                  {fi ? "Lopeta" : "Stop"}
                </button>
                <span role="status" />
              </div>
              <span className="speech-fallback">{fi ? "Kuuntelu ei käytössä" : "Audio unavailable"}</span>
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
            {p.solution && c?.solution && (
              <details className="solution">
                <summary>{fi ? "Avaa projektin malliratkaisu" : "Open the reference solution"}</summary>
                <p>
                  {fi
                    ? "Kokeile ensin omaa ratkaisua. Vertaa alkuperäistä tehtävää erillisessä kansiossa ja tee näyttötehtävän muutos itse."
                    : "Try your solution first. Compare the original task in a separate folder and implement the assessment change yourself."}
                </p>
                <a
                  download={c.solution}
                  href={"data:text/plain;charset=utf-8," + encodeURIComponent(p.solution)}
                >
                  {fi ? "Lataa malliratkaisu" : "Download solution"} · {c.solution} ↓
                </a>
                <pre tabIndex={0}>
                  <code>{p.solution}</code>
                </pre>
              </details>
            )}
            <Evidence p={p} />
            <Lab p={p} />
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
            {c && !next && !following && (
              <a className="primary" href={url.courses}>
                {fi ? "Palaa kurssiluetteloon" : "Return to all courses"} →
              </a>
            )}
            {following && !next && (
              <a className="primary" href={following.path}>
                {fi ? "Seuraava kurssi" : "Next course"} · {following.title} →
              </a>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
