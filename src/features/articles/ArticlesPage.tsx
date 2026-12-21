import type { Page } from "../../lib/catalog";
import { paths } from "../../config/site";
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
  return (
    <section className="wrap section narrow">
      <h1>{p.title}</h1>
      <p className="lead">
        {fi
          ? "Löydä apua arjen Windows-pulmiin. Jos tietoja on vaarassa kadota, pysähdy ennen korjaamista."
          : "Solve everyday Windows problems. If your files are at risk, pause before making changes."}
      </p>
      <a href={paths[p.lang].start}>{fi ? "Mistä aloitan?" : "Where do I start?"} →</a>
      <GuideLinks items={pages.filter((a) => a.type === "article" && a.lang === p.lang)} />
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
export const terms = [
  [
    "Branch",
    "Haara",
    "Erillinen kehityslinja. Voit tarkistaa muutoksen ennen sen yhdistämistä päähaaraan.",
    "A separate line of work for checking a change before merging it.",
  ],
  [
    "Commit",
    "Git-tallennus",
    "Nimetty tallennuspiste projektin historiassa. Tiedoston tallennus editorissa ei tee committia.",
    "A recorded snapshot of a project. Saving a file in an editor does not create one.",
  ],
  [
    "Deploy",
    "Julkaisu",
    "Valitun version vieminen käyttöympäristöön, esimerkiksi verkkosivuksi.",
    "Putting a particular version into an environment such as a live website.",
  ],
  [
    "DNS",
    "Nimipalvelu",
    "Yhdistää verkkonimen sitä koskeviin tietoihin, kuten IP-osoitteeseen.",
    "Connects a domain name to records such as an IP address.",
  ],
  [
    "Git",
    "Versionhallinta",
    "Ohjelma, jolla voit seurata ja verrata tiedostojen muutoksia paikallisesti.",
    "A tool for tracking and comparing versions of files locally.",
  ],
  [
    "HTML",
    "Merkintäkieli",
    "Kuvaa sivun rakenteen, esimerkiksi otsikon ja linkin.",
    "Describes a page’s structure, including headings and links.",
  ],
  [
    "Pull request",
    "Muutosehdotus",
    "Pyyntö tarkistaa ja yhdistää haarassa tehdyt muutokset.",
    "A request to review and merge changes from a branch.",
  ],
  [
    "Push",
    "Lähetys",
    "Siirtää Git-tallennukset etärepoon. Tarkista erikseen, päivittyikö sivusto.",
    "Sends commits to a remote repository. Check the website separately.",
  ],
  [
    "Repository",
    "Repo",
    "Projektin tiedostot ja niiden versiohistoria.",
    "A project’s files and version history.",
  ],
  ["Save", "Tallenna", "Kirjoittaa editorin muutokset tiedostoon.", "Writes your edits to a file."],
];
export function Glossary({ p }: { p: Page }) {
  return (
    <article className="wrap section narrow">
      <h1>{p.title}</h1>
      <dl>
        {terms.map(([en, fi, a, b]) => (
          <div key={en} id={en.toLowerCase().replace(" ", "-")}>
            <dt>
              <span lang="en">{en}</span> · <span lang="fi">{fi}</span>
            </dt>
            <dd>{p.lang === "fi" ? a : b}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
