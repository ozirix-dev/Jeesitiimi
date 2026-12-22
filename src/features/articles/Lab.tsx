import type { Page } from "../../lib/catalog";

export function Lab({ p }: { p: Page }) {
  const fi = p.lang === "fi";
  if (p.key === "resolve")
    return (
      <section className="lab" data-lab="merge" aria-labelledby="lab-heading" hidden>
        <p className="eyebrow">{fi ? "Selainharjoitus" : "Browser exercise"}</p>
        <h2 id="lab-heading">{fi ? "Yhdistä reittirivi" : "Merge the route"}</h2>
        <p>
          {fi
            ? "Main siirsi lähtöaikaa, gate vaihtoi porttia. Säilytä molemmat päätökset."
            : "Main changed the departure time and gate changed the starting point. Keep both decisions."}
        </p>
        <dl>
          {[
            ["main", "start=10:30 | gate=A"],
            ["gate", "start=09:00 | gate=B"],
          ].map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <code>{value}</code>
              </dd>
            </div>
          ))}
        </dl>
        <form autoComplete="off">
          <label htmlFor="line">{fi ? "Ratkaisusi tiedostoon" : "Your solution for"} route.txt</label>
          <input
            id="line"
            type="text"
            defaultValue="start=09:00 | gate=A"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={100}
          />
          <div className="actions">
            <button type="submit" className="primary">
              {fi ? "Tarkista rivi" : "Check line"}
            </button>
            <button type="reset">{fi ? "Palauta lähtörivi" : "Reset line"}</button>
          </div>
        </form>
        <output role="status" />
        <small>{fi ? "Kokeilu ei muuta tiedostojasi." : "This exercise leaves your files unchanged."}</small>
      </section>
    );
  if (p.key !== "decision") return null;
  const rounds = fi
    ? [
        [
          "c57a101",
          "Linkki ja otsikko käyttävät nyt tunnistetta polku. Vanhan osoitteen #kartta pitää toimia. Napsautustesti meni läpi.",
          "Pyydä säilyttämään #kartta",
          "Odota saman testin uusintaa",
          "Hyväksy muutos",
        ],
        [
          "d57a102",
          "Tekijä palautti tunnisteen kartta molempiin kohtiin. Rakennetesti onnistui. Vanhan osoitteen ja uuden linkin testi on jonossa.",
          "Pyydä uutta linkkitekstiä",
          "Odota molempien reittien tulosta",
          "Hyväksy muutos",
        ],
        [
          "d57a102",
          "Sama versio on yhä uusin. Molemmat reitit vievät oikeaan otsikkoon ja kaikki sovitut testit onnistuivat. Vain pyydetty teksti muuttui.",
          "Pyydä uutta tunnistetta",
          "Odota vanhemman version testejä",
          "Hyväksy ehdotus katselmoijana",
        ],
      ]
    : [
        [
          "c57a101",
          "Both link and heading now use polku. The old #kartta address must work. The click test passed.",
          "Request that #kartta be kept",
          "Wait for the same test to run again",
          "Approve the change",
        ],
        [
          "d57a102",
          "The author restored kartta in both places. The markup check passed. The test covering both the old address and new link is queued.",
          "Ask for a different label",
          "Wait for the result covering both paths",
          "Approve the change",
        ],
        [
          "d57a102",
          "The same revision is still current. Both paths lead to the intended heading and all required checks passed. Only the requested wording changed.",
          "Request a new id",
          "Wait for tests on the older revision",
          "Approve as reviewer",
        ],
      ];
  return (
    <section className="lab" data-lab="review" aria-labelledby="lab-heading" hidden>
      <p className="eyebrow">{fi ? "Simulaatio · Muutosehdotus 57" : "Simulation · Pull request 57"}</p>
      <h2 id="lab-heading">{fi ? "Mitä vastaat tekijälle?" : "What would you tell the author?"}</h2>
      {rounds.map(([sha, question, ...answers], index) => (
        <div key={index} data-round={index} hidden={index !== 0}>
          <h3 tabIndex={-1}>
            {index + 1} / 3 · <code>{sha}</code>
          </h3>
          <p>{question}</p>
          {answers.map((answer, i) => (
            <button type="button" key={answer} data-choice={["fix", "wait", "approve"][i]}>
              {answer}
            </button>
          ))}
        </div>
      ))}
      <output role="status" />
      <button type="button" data-next="" hidden>
        {fi ? "Seuraava tilanne" : "Next situation"} →
      </button>
      <button type="button" data-restart="">
        {fi ? "Aloita alusta" : "Start over"}
      </button>
      <small>{fi ? "Harjoitus ei lähetä mitään GitHubiin." : "This exercise sends nothing to GitHub."}</small>
    </section>
  );
}
