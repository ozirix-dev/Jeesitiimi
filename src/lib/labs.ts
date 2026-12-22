import { mergeCheck } from "./merge-check";

export function labs(fi: boolean) {
  const lab = document.querySelector<HTMLElement>("[data-lab]");
  if (!lab) return;
  const output = lab.querySelector("output")!;
  lab.hidden = false;
  if (lab.dataset.lab === "merge") {
    const input = lab.querySelector("input")!;
    const clear = () => {
      output.textContent = "";
      input.removeAttribute("aria-invalid");
    };
    input.oninput = clear;
    input.form!.onreset = clear;
    input.form!.onsubmit = (e) => {
      e.preventDefault();
      const result = mergeCheck(input.value);
      const note = {
        format: fi
          ? "Tarkista kirjainkoko, välit ja muoto start=HH:MM | gate=X."
          : "Check case, spacing and the format start=HH:MM | gate=X.",
        time: fi
          ? "Portti on oikein. Tarkista main-haaran aika."
          : "The gate is right. Check the time on main.",
        gate: fi
          ? "Aika on oikein. Mikä portti valittiin gate-haarassa?"
          : "The time is right. Which gate did the gate branch select?",
        both: fi
          ? "Tarkista sekä main-haaran aika että gate-haaran portti."
          : "Check the time on main and the gate on the gate branch.",
        correct: fi
          ? "Oikein. Uusi aika ja uusi portti säilyivät. Tarkista vielä oma tiedostosi."
          : "Correct. You kept both changes. Verify your own file next.",
      };
      input.setAttribute("aria-invalid", String(result !== "correct"));
      output.textContent = note[result];
    };
    return;
  }
  const rounds = Array.from(lab.querySelectorAll<HTMLElement>("[data-round]"));
  const next = lab.querySelector<HTMLButtonElement>("[data-next]")!;
  const restart = lab.querySelector<HTMLButtonElement>("[data-restart]")!;
  let current = 0;
  function show(index: number) {
    current = index;
    output.textContent = "";
    next.hidden = true;
    rounds.forEach((row, i) => {
      row.hidden = i !== index;
      row.querySelectorAll("button").forEach((button) => button.removeAttribute("aria-pressed"));
    });
    rounds[index].querySelector("h3")!.focus();
  }
  const messages = fi
    ? [
        [
          "Oikein. Jaetulta osoitteelta katosi kohde. Pyydä korjaus ja suoran osoitteen testi.",
          "Napsautustesti ei kata jaettua osoitetta. Etsi osoite, joka menetti kohteensa.",
        ],
        [
          "Oikein. Tarkista uuden version molemmat kulkureitit ennen hyväksyntää.",
          "Korjaus näyttää oikealta, mutta pakollinen testi on vielä kesken.",
        ],
        [
          "Katselmointi valmis. Päätöksesi perustuu uusimpaan versioon, molempiin reitteihin ja rajattuun muutokseen. Hyväksyminen ja yhdistäminen ovat eri toimia.",
          "Vertaa näyttöä sovittuihin ehtoihin. Mikä niistä on vielä täyttämättä?",
        ],
      ]
    : [
        [
          "Correct. The shared address lost its target. Ask for a fix and a direct-link test.",
          "A click test does not cover the shared address. Which target disappeared?",
        ],
        [
          "Correct. Verify both paths on the new revision before approval.",
          "The fix looks right but the required test is pending.",
        ],
        [
          "Review complete. You checked the latest revision, both paths and the change scope. Approval and merging are separate actions.",
          "Compare the evidence with the agreed criteria. Which is still missing?",
        ],
      ];
  for (const row of rounds) {
    const choices = row.querySelectorAll<HTMLButtonElement>("[data-choice]");
    choices.forEach(
      (button) =>
        (button.onclick = () => {
          choices.forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
          const correct = button.dataset.choice === ["fix", "wait", "approve"][current];
          output.textContent = messages[current][correct ? 0 : 1];
          next.hidden = !correct || current === rounds.length - 1;
        }),
    );
  }
  next.onclick = () => show(current + 1);
  restart.onclick = () => show(0);
}
