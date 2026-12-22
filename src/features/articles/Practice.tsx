import type { Page } from "../../lib/catalog";

export function StartingPoint({ p, lessons }: { p: Page; lessons: Page[] }) {
  const fi = p.lang === "fi",
    local = p.key === "local";
  const entry = lessons.find((item) => item.key === (local ? "html" : "prepare"))!;
  return (
    <>
      <details className="placement">
        <summary>{fi ? "Mistä jaksosta aloitan?" : "Which lesson should I start with?"}</summary>
        <p>
          {local
            ? fi
              ? "Löydätkö saman tiedoston kansiosta, editorista ja päätteestä? Jos jokin vaihe on uusi, aloita ensimmäisestä jaksosta."
              : "Can you locate the same file in a folder, the editor and a terminal? If any step is new, start with lesson one."
            : fi
              ? "Osaatko vaihtaa oman harjoitussivusi otsikon ja näyttää muutoksen Gitissä? Jos sivu puuttuu, saat ensimmäisestä jaksosta valmiin tiedoston."
              : "Can you change a heading on a practice page and show the change in Git? If you need a page, lesson one includes a starter file."}
        </p>
        <p>
          {local
            ? fi
              ? "Jos osaat jo käsitellä tiedostoja, voit aloittaa sivun tekemisestä. Tarvitset oman tyhjän harjoituskansion, VS Coden ja Gitin."
              : "Already comfortable with files? Start building your page in an empty practice folder with VS Code and Git installed."
            : fi
              ? "Jos jatkat aiemmalla projektilla, käy ensin läpi sen historia. Voit tehdä paikalliset tarkistukset ennen palveluihin kirjautumista."
              : "Bringing a project? Review its history first. You can do the local checks before signing in."}
        </p>
        <a href={entry.path + (local ? "" : "#existing")}>
          {local
            ? fi
              ? "Siirry HTML-harjoitukseen"
              : "Go to the HTML exercise"
            : fi
              ? "Tarkista oma projekti"
              : "Check your own project"}{" "}
          →
        </a>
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
