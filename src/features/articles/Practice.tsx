import type { Page } from "../../lib/catalog";

type Entry = { start: string; fi: string[]; en: string[] };
const introductions: Record<string, Entry> = {
  local: {
    start: "html",
    fi: [
      "Tarvitset Windows-tietokoneen ja luvan asentaa VS Coden ja Gitin. Ohjelmointikokemusta tai palvelutilejä ei tarvita.",
      "Löydätkö saman tiedoston kansiosta, editorista ja päätteestä? Jos jokin vaihe on uusi, aloita ensimmäisestä jaksosta. Muuten voit aloittaa omassa tyhjässä harjoituskansiossa suoraan HTML-sivusta.",
      "Siirry HTML-harjoitukseen",
    ],
    en: [
      "You need Windows and permission to install VS Code and Git. No coding experience or service accounts required.",
      "Can you locate the same file in a folder, the editor and a terminal? If any step is new, start with lesson one. Otherwise, start building your page in an empty practice folder.",
      "Go to the HTML exercise",
    ],
  },
  publish: {
    start: "prepare",
    fi: [
      "Tarvitset GitHub- ja Cloudflare-tilit ja julkaisuoikeudet. Voit käyttää omaa harjoitussivua tai valmista esimerkkiä. Et tarvitse omaa verkkotunnusta.",
      "Voitko näyttää otsikon muutoksen selaimessa ja Gitin historiassa? Jos kyllä, tarkista oma projektisi. Jos sivu puuttuu, saat ensimmäisestä jaksosta valmiin tiedoston.",
      "Tarkista oma projekti",
    ],
    en: [
      "You need GitHub and Cloudflare accounts and permission to publish. Bring your practice site or use the included example. No custom domain required.",
      "Can you show a heading change in a browser and in Git history? If so, check your project. Otherwise lesson one includes a starter file.",
      "Check your own project",
    ],
  },
  team: {
    start: "resolve",
    fi: [
      "Tarvitset Gitin, PowerShellin ja oman tyhjän kansion. Harjoittelet molempien tekijöiden rooleja paikallisesti. Et tarvitse verkkopalvelutiliä.",
      "Osaatko tarkistaa työkansion, valita yhden tiedoston Git-tallennukseen ja lukea vertailua? Jos osaat, aloita ensimmäisestä jaksosta. Voit kokeilla pelkkää ratkaisua myös selaimessa.",
      "Kokeile ristiriidan ratkaisua",
    ],
    en: [
      "You need Git, PowerShell and an empty folder. Play both contributors locally without an online account.",
      "Can you verify the working folder, stage one file and read a diff? If so, start with lesson one. You can also try just the conflict exercise in your browser.",
      "Try resolving a conflict",
    ],
  },
  "review-lab": {
    start: "decision",
    fi: [
      "Harjoittelet kuvitteellisen GitHub-muutosehdotuksen käsittelyä sekä katselmoijana että tekijänä. Tarvitset vain selaimen. Mitään ei lähetetä GitHubiin.",
      "Tunnistatko muutetun rivin ja osaatko verrata linkin href-arvoa kohdeotsikon tunnisteeseen? Aloita rajauksesta tai kokeile suoraan itsenäistä päätöstehtävää.",
      "Siirry päätöstehtävään",
    ],
    en: [
      "Review a simulated GitHub pull request as both reviewer and author. You need only a browser. Nothing is sent to GitHub.",
      "Can you spot a changed line and compare a link’s href with a heading’s id? Start with the scope or try the independent decision exercise.",
      "Go to the decision exercise",
    ],
  },
};
export function StartingPoint({ p, lessons }: { p: Page; lessons: Page[] }) {
  const fi = p.lang === "fi",
    intro = introductions[p.key];
  const [requirements, prompt, action] = intro[p.lang];
  const entry = lessons.find((item) => item.key === intro.start)!;
  return (
    <>
      <p>{requirements}</p>
      <details className="placement">
        <summary>{fi ? "Mistä jaksosta aloitan?" : "Which lesson should I start with?"}</summary>
        <p>{prompt}</p>
        <a href={entry.path + (p.key === "publish" ? "#existing" : "")}>{action} →</a>
      </details>
      <div className="actions">
        <a className="primary" href={lessons[0].path}>
          {fi ? "Aloita kurssi" : "Start course"} →
        </a>
        <a href={lessons.at(-1)!.path}>{fi ? "Kokeile lopputehtävää" : "Try the final task"} →</a>
      </div>
      <a hidden className="resume" data-continue="" />
    </>
  );
}

export function Practice({ p }: { p: Page }) {
  const fi = p.lang === "fi";
  if (!p.check) return null;
  const { prompt, answer, options } = p.check;
  return (
    <section className="practice" aria-labelledby="practice-title">
      <h2 id="practice-title">{fi ? "Testaa osaamistasi" : "Check your understanding"}</h2>
      <p>{prompt}</p>
      <p className="instruction">
        {fi ? "Avaa vastaus nähdäksesi perustelun." : "Choose an answer to see the reasoning."}
      </p>
      {options.map(([label, reason], index) => (
        <details key={label} name="practice" data-correct={answer === index}>
          <summary>{label}</summary>
          <p>
            <strong>
              {answer === index ? (fi ? "Oikein." : "Correct.") : fi ? "Kokeile vielä." : "Try again."}
            </strong>{" "}
            {reason}
          </p>
        </details>
      ))}
    </section>
  );
}
