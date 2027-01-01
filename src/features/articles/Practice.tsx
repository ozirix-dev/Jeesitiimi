import type { Page } from "../../lib/catalog";

type Entry = { start: string; fi: string[]; en: string[] };
const introductions: Record<string, Entry> = {
  "ai-basics": {
    start: "ai-prompt",
    fi: [
      "Tarvitset vain kirjoitusvälineet ja laskimen. Voit käyttää tekoälyä tai tutkia mukana tulevia esimerkkivastauksia ilman tiliä. Kuusi neljän tunnin jaksoa ja 12 tunnin lopputyö.",
      "Miten erotat vakuuttavan lauseen tarkistetusta tiedosta? Aloita ensimmäisestä jaksosta tai kokeile kahden ohjeen vertailua.",
      "Vertaa kahta tehtävänantoa",
    ],
    en: [
      "Bring a notebook and a calculator. Use an AI assistant or study the sample answers without an account. Six four-hour lessons and a 12-hour project.",
      "How do you tell a plausible sentence from a verified fact? Start at the beginning or compare two instructions.",
      "Compare two prompts",
    ],
  },
  "chatgpt-codex": {
    start: "codex-trace",
    fi: [
      "Tarvitset tekstieditorin, oman tyhjän kansion ja Pythonin 3.11 tai uudemman. Työnjakoa voit harjoitella myös ilman palvelutilejä. Osoita ohjelman toiminta paikallisella ajolla. Kuusi kuuden tunnin jaksoa ja 24 tunnin lopputyö.",
      "Tunnistatko oikean työkansion ja sen muokkausluvan? Jos osaat jo rajata työn, tutki ensimmäistä virhettä.",
      "Tutki lähtötilan virhettä",
    ],
    en: [
      "Use a text editor, an empty folder and Python 3.11 or later. You can simulate the division of work without service accounts. Demonstrate the program with a real local run. Six six-hour lessons and a 24-hour project.",
      "Can you identify the right workspace and check permission to edit it? If so, try reproducing the first defect.",
      "Reproduce the starting failure",
    ],
  },
  containers: {
    start: "container-demo",
    fi: [
      "Tarvitset PowerShellin ja Docker Composen. Käyttötestiin tarvitset lisäksi paikallisen Linux-konttiympäristön ja Python-kuvan. Tiedoston voi katselmoida ilman käynnistystä.",
      "Osaatko jo selittää, miksi terve kontti ei välttämättä vastaa selaimelle?",
      "Kokeile portin vaihtoa",
    ],
    en: [
      "Use PowerShell and Docker Compose. Running the service also requires a local Linux container engine and the Python image. A configuration review works without starting the service.",
      "Can you explain why a healthy container might be unreachable from a browser?",
      "Try changing the port",
    ],
  },
  pipeline: {
    start: "gate-demo",
    fi: [
      "Tarvitset Node.js 22:n tai uudemman, PowerShellin ja JavaScriptin perusteet. Simulaatio toimii paikallisesti ilman GitHub-tiliä.",
      "Miten estät yhden version hyväksynnän käyttämisen toiseen versioon?",
      "Tee julkaisukatselmus",
    ],
    en: [
      "Use Node.js 22 or later, PowerShell and basic JavaScript. The simulation runs locally without a GitHub account.",
      "How would you prevent an approval for one version from authorising another?",
      "Review a release",
    ],
  },
  recovery: {
    start: "restore-demo",
    fi: [
      "Tarvitset Python 3.11:n tai uudemman, PowerShellin sekä Pythonin ja SQL:n perusteet. Kaikki harjoitustiedot ovat kuvitteellisia ja pysyvät muistissa.",
      "Miten osoitat, että kaikki vahvistetut varaukset ovat mukana palautuksessa?",
      "Arvioi avaamispäätös",
    ],
    en: [
      "Use Python 3.11 or later, PowerShell and basic Python and SQL. All records are fictional and stay in memory.",
      "How would you prove the recovery includes every confirmed booking?",
      "Decide whether to reopen",
    ],
  },
  shifts: {
    start: "shift-demo",
    fi: [
      "Tarvitset Python 3.11:n tai uudemman, Gitin, Braven ja editorin. Olet jo käyttänyt SQL:ää ja JavaScriptiä. Käytä vain harjoitustietoja omalla koneellasi.",
      "Osaatko jo selittää, miksi toinen tallennus voi epäonnistua, vaikka molemmat syötteet kelpaavat? Aloita vian toistosta tai kokeile suoraan näyttöä.",
      "Avaa osaamisnäyttö",
    ],
    en: [
      "Use Python 3.11 or later, Git, Brave and an editor. You should have experience with SQL and JavaScript. Use only fictional data on your own machine.",
      "Can you explain why the second save can fail even when both inputs are valid? Start by reproducing the defect or try the assessment.",
      "Open the assessment",
    ],
  },
  loans: {
    start: "loan-demo",
    fi: [
      "Tarvitset Python 3.11:n tai uudemman, Gitin, Braven ja editorin. Olet jo käyttänyt SQL:ää ja JavaScriptiä. Käytä vain harjoitustietoja omalla koneellasi.",
      "Pystytkö osoittamaan, että toisen tuotteen puuttuminen palauttaa ensimmäisen saldon? Aloita vian toistosta tai kokeile suoraan näyttöä.",
      "Avaa osaamisnäyttö",
    ],
    en: [
      "Use Python 3.11 or later, Git, Brave and an editor. You should have experience with SQL and JavaScript. Use only fictional data on your own machine.",
      "Can you show that missing stock for the second item restores the first balance? Start by reproducing the defect or try the assessment.",
      "Open the assessment",
    ],
  },
  board: {
    start: "board-demo",
    fi: [
      "Tarvitset Braven, editorin ja JavaScriptin perusteet. Teet yhdestä HTML-tiedostosta toimivan sovelluksen.",
      "Osaatko jo testata suoran linkin, selaushistorian ja tyhjän näkymän? Voit aloittaa näytöstä tai edetä vaiheittain.",
      "Avaa projektinäyttö",
    ],
    en: [
      "Use Brave, an editor and basic JavaScript to turn one HTML file into a working app.",
      "Can you test a deep link, browser history and an empty view? Try the assessment or work through the project.",
      "Open project assessment",
    ],
  },
  inventory: {
    start: "inventory-demo",
    fi: [
      "Tarvitset Windowsin, PowerShell 7:n, editorin ja oman tyhjän harjoituskansion. Osaat jo käsitellä taulukoita.",
      "Osaatko erottaa vertailuvirheen tiedostoerosta ja testata piilotetut tiedostot? Voit aloittaa näytöstä tai edetä vaiheittain.",
      "Avaa projektinäyttö",
    ],
    en: [
      "Use Windows, PowerShell 7, an editor and an empty practice folder. You should be familiar with arrays.",
      "Can you distinguish a failed comparison from a file difference and test hidden files? Try the assessment or work through the project.",
      "Open project assessment",
    ],
  },
  ledger: {
    start: "ledger-demo",
    fi: [
      "Tarvitset Python 3.11:n tai uudemman sekä editorin. Osaat jo käyttää funktioita ja sanakirjoja. Kaikki tapahtumat ovat kuvitteellisia.",
      "Osaatko jo käsitellä uusinnan, peruutuksen ja kapasiteetin muutoksen? Voit aloittaa näytöstä tai edetä vaiheittain.",
      "Avaa projektinäyttö",
    ],
    en: [
      "Use Python 3.11 or later and an editor. You should know functions and dictionaries. All records are fictional.",
      "Can you handle retries, cancellations and a change of capacity? Try the assessment or work through the project.",
      "Open project assessment",
    ],
  },
  routes: {
    start: "routes-demo",
    fi: [
      "Tarvitset Node.js 22:n tai uudemman, editorin sekä JavaScriptin perusteet. Käytät kuvitteellisia polkuja ilman Cloudflare-tiliä.",
      "Osaatko todistaa, ettei vanha linkki katoa tai jää silmukkaan? Voit aloittaa näytöstä tai edetä vaiheittain.",
      "Avaa projektinäyttö",
    ],
    en: [
      "Use Node.js 22 or later, an editor and basic JavaScript. All paths are fictional. No Cloudflare account required.",
      "Can you show that old links neither disappear nor loop? Try the assessment or work through the project.",
      "Open project assessment",
    ],
  },
  web: {
    start: "audit-web",
    fi: [
      "Brave ja tekstieditori riittävät. Osaat jo avata paikallisen HTML-tiedoston.",
      "Tunnistatko otsikkotasot ja selaimen kohdistuksen? Kokeile ensin tarkastusta tai rakenna sivu vaiheittain.",
      "Avaa näyttötehtävä",
    ],
    en: [
      "Use Brave and a text editor. You should be able to open a local HTML file.",
      "Can you recognise heading levels and keyboard focus? Try the audit first or build the page step by step.",
      "Open the assessment",
    ],
  },
  logic: {
    start: "matrix",
    fi: [
      "Tarvitset editorin, Node.js:n ja TypeScript-kääntäjän. Käytä valmista harjoitusympäristöä, jossa tsc löytyy päätteestä.",
      "Jos osaat kirjoittaa funktion, määritä hyväksytyt syötteet. Jos tunnet jo tyyppien kaventamisen, kokeile rajatapauksia.",
      "Avaa näyttötehtävä",
    ],
    en: [
      "Use an editor, Node.js and a TypeScript compiler. Work in a practice environment with tsc on the command path.",
      "If you can write a function, define its accepted inputs. If you already know narrowing, try the edge cases.",
      "Open the assessment",
    ],
  },
  shell: {
    start: "report-data",
    fi: [
      "Tarvitset PowerShellin ja Linuxin Bashin sekä awk-ohjelman. Käytä samaa harjoitusaineistoa kummassakin ympäristössä.",
      "Tunnistatko nykyisen kansion ja CSV-otsikkorivin? Kokeile ensin tulosten vertailua tai aloita hakemistosta.",
      "Avaa näyttötehtävä",
    ],
    en: [
      "Use PowerShell and a Linux shell with Bash and awk. Use the same practice data in both environments.",
      "Can you identify your working directory and CSV header? Try comparing results or start with the folder check.",
      "Open the assessment",
    ],
  },
  network: {
    start: "dns-incident",
    fi: [
      "Harjoitus käyttää kuvitteellista verkkotunnusta ja valmiita havaintoja. Tarvitset vain selaimen.",
      "Jos tunnet tietuetyypit ja välimuistin, kokeile häiriötilannetta. Älä muuta oikeaa verkkotunnusta.",
      "Avaa näyttötehtävä",
    ],
    en: [
      "Work with a fictional domain and recorded observations. Only a browser is needed.",
      "If you know record types and caching, start with the incident. Leave real domains untouched.",
      "Open the assessment",
    ],
  },
  quality: {
    start: "rollback",
    fi: [
      "Tarvitset Node.js:n version 22 tai uudemman, PowerShellin ja erillisen harjoituskansion. Testit ajetaan paikallisesti. Julkaisu on simulaatio.",
      "Osaatko selittää epäonnistuneen testin? Aloita testistä tai arvioi suoraan palautuspäätöstä.",
      "Avaa näyttötehtävä",
    ],
    en: [
      "Use Node.js 22 or later and PowerShell in a separate folder. Tests run locally and the release is simulated.",
      "Can you explain a failing assertion? Start with a test or try the rollback decision.",
      "Open the assessment",
    ],
  },
  service: {
    start: "api-test",
    fi: [
      "Käytä Python 3.11–3.14:ää ja sen sqlite3-moduulia. Esimerkkikanta elää vain muistissa. Palvelinporttia ei avata.",
      "Jos hallitset SQL:n perusteet, tarkista ensin palvelun rajatapaukset. Muuten aloita vastaussopimuksesta.",
      "Avaa näyttötehtävä",
    ],
    en: [
      "Use Python 3.11–3.14 with sqlite3. The exercise database lives in memory and opens no network port.",
      "Know basic SQL? Try the service edge cases first. Otherwise start with the response contract.",
      "Open the assessment",
    ],
  },
  project: {
    start: "defence",
    fi: [
      "Tarvitset editorin, Braven ja Gitin. Hyödynnät HTML-, JavaScript-, testaus- ja julkaisutaitoja. Kaikki työ on paikallista.",
      "Kokeile ensin lopputyön arviointia. Jos et vielä osaa perustella jokaista päätöstä, aloita toimeksiannosta.",
      "Avaa näyttötehtävä",
    ],
    en: [
      "Use an editor, Brave and Git. Apply HTML, JavaScript, testing and release skills. All work stays local.",
      "Read the assessment first. If you cannot justify every decision yet, start with the brief.",
      "Open the assessment",
    ],
  },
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
      {p.course?.runtime && (
        <p className="workshop-note">
          {fi
            ? "Lue ladattu tiedosto ennen ajoa. Ensimmäisen testin kuuluu epäonnistua. Palvelin toimii vain omalla koneellasi. Pysäytä se päätteessä näppäimillä Ctrl+C."
            : "Read the download before running it. The first test should fail. The server runs only on your computer. Stop it with Ctrl+C in the terminal."}
        </p>
      )}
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
