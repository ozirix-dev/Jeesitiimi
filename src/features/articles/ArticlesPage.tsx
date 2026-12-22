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
    "File extension",
    "Tiedostopääte",
    "Nimen loppuosa, joka kertoo tiedostotyypistä. Esimerkiksi sivu.html.txt on tekstitiedosto.",
    "The last part of a filename indicates its type. For example, page.html.txt ends in a text extension.",
  ],
  [
    "Terminal",
    "Pääte",
    "Ikkuna tekstikomennoille. Get-Location näyttää PowerShellin nykyisen kansion.",
    "A window for text commands. Get-Location shows the current folder in PowerShell.",
  ],
  [
    "Link target",
    "Linkin kohde",
    "Osoite tai sivun kohta, johon linkki vie. Esimerkiksi #kohde viittaa elementtiin, jonka id on kohde.",
    "The address or part of a page a link opens. For instance, #kohde points to an element with the id kohde.",
  ],
  [
    "Diff",
    "Muutosvertailu",
    "Vertailu kertoo, mikä muuttui. Miinus merkitsee poistettua riviä ja plus lisättyä.",
    "A comparison of two versions. A minus marks a removed line and a plus marks an added one.",
  ],
  [
    "Remote",
    "Etärepo",
    "Yhteys toiseen Git-repoon. Esimerkiksi origin voi viitata omaan GitHub-repoosi.",
    "A connection to another repository. For example, origin may point to your GitHub repository.",
  ],
  [
    "Preview",
    "Esikatselu",
    "Kokeiluversion oma osoite, joka voi olla julkinen. Tarkista erikseen varsinaisen sivuston osoite.",
    "A separate address for a trial version. It may be public. Check the production address separately.",
  ],
  [
    "Rollback",
    "Palautus",
    "Aiemman toimivan julkaisun ottaminen uudelleen käyttöön. Tarkista myös lähdekoodi.",
    "Putting an earlier working deployment back into use. Check the source files too.",
  ],
  [
    "Staging area",
    "Valmistelualue",
    "Seuraavaan Git-tallennukseen valittu sisältö. Tarkista se komennolla git diff --cached.",
    "The content selected for your next commit. Inspect it with git diff --cached.",
  ],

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
export const termId = (name: string) => name.toLowerCase().replaceAll(" ", "-");
const concepts: Record<string, string[]> = {
  folder: ["File extension"],
  editor: ["Terminal", "Save"],
  html: ["HTML", "Link target"],
  git: ["Git", "Repository", "Commit"],
  compare: ["Diff", "Staging area"],
  repair: ["Diff", "Link target"],
  prepare: ["Repository", "Remote"],
  github: ["Push", "Remote"],
  pages: ["DNS", "Deploy"],
  review: ["Branch", "Pull request", "Preview"],
  deploy: ["Deploy", "Preview"],
  recover: ["Rollback", "Commit"],
};
export function LessonTerms({ p }: { p: Page }) {
  const fi = p.lang === "fi";
  return (
    <details className="concepts">
      <summary>{fi ? "Jakson sanasto" : "Lesson glossary"}</summary>
      <dl>
        {concepts[p.key]?.map((name) => {
          const [en, fin, a, b] = terms.find((t) => t[0] === name)!;
          return (
            <div key={en}>
              <dt>
                {fi ? fin : en} · <span lang={fi ? "en" : "fi"}>{fi ? en : fin}</span>
              </dt>
              <dd>{fi ? a : b}</dd>
            </div>
          );
        })}
      </dl>
      <a href={paths[p.lang].glossary}>{fi ? "Koko sanasto" : "Full glossary"} →</a>
    </details>
  );
}
export function Glossary({ p }: { p: Page }) {
  return (
    <article className="wrap section narrow">
      <h1>{p.title}</h1>
      <dl>
        {terms.map(([en, fi, a, b]) => (
          <div key={en} id={termId(en)}>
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
