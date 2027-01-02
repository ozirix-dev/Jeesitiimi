import type { Lang } from "../config/site";

/**
 * Legacy glossary data. These 61 concepts predate the wiki and remain the
 * source for `/sanasto` anchors, lesson concept lists and search synonyms.
 * Wiki articles add depth; they do not replace these definitions.
 */
export type GlossaryTerm = readonly [en: string, fi: string, fiDefinition: string, enDefinition: string];
export const terms: GlossaryTerm[] = [
  [
    "Container",
    "Kontti",
    "Eristetty ympäristö, jossa sovellus ajetaan kuvan pohjalta.",
    "An isolated environment that runs an application from an image.",
  ],
  [
    "Port mapping",
    "Porttiohjaus",
    "Yhteys isäntäkoneen portista kontin kohdeporttiin.",
    "A mapping from a host port to a port inside a container.",
  ],
  [
    "Health check",
    "Terveystarkistus",
    "Toistuva koe, jolla mitataan palvelun tilaa.",
    "A recurring probe that checks service health.",
  ],
  [
    "CD",
    "Jatkuva toimitus",
    "Muutokset valmistellaan julkaistaviksi toistettavalla prosessilla.",
    "Continuous delivery keeps changes ready for release through a repeatable process.",
  ],
  [
    "Snapshot",
    "Tilannekuva",
    "Kopio tiedoista tietyllä hetkellä.",
    "A copy of data at a particular point in time.",
  ],
  [
    "RPO",
    "Palautuspistetavoite",
    "Kuinka pitkältä ajalta tietoja saa enintään menettää.",
    "Recovery point objective, the maximum tolerable data loss expressed in time.",
  ],
  [
    "RTO",
    "Palautumisaikatavoite",
    "Tavoiteajassa palvelun pitää palata sovittuun käyttöön.",
    "Recovery time objective, the target time for restoring agreed service.",
  ],
  [
    "Optimistic concurrency",
    "Optimistinen samanaikaisuuden hallinta",
    "Kirjoitus onnistuu vain, jos tieto ei ole muuttunut sen lukemisen jälkeen.",
    "A write succeeds only if the data has not changed since it was read.",
  ],
  [
    "Fragment",
    "Osoitteen tunnisteosa",
    "Risuaitaa seuraava osoitteen osa, johon voidaan tallentaa näkymän valinta.",
    "Part of a URL after the hash sign that can carry a view selection.",
  ],
  [
    "Status message",
    "Tilaviesti",
    "Kertoo esimerkiksi tulosten muuttumisesta siirtämättä käyttäjän kohdistusta.",
    "Reports a change such as a new result count without moving focus.",
  ],
  [
    "Baseline",
    "Vertailuversio",
    "Ennalta valittu aineisto, johon ehdokasta verrataan.",
    "An agreed reference against which a candidate is checked.",
  ],
  [
    "Exit code",
    "Paluukoodi",
    "Prosessin päättyessä annettava numero, jonka merkityksen ohjelma määrittää.",
    "A number returned when a process ends, interpreted according to that tool's contract.",
  ],
  [
    "Digest",
    "Tiiviste",
    "Tiedoston tavuista laskettu arvo, jolla voidaan verrata sisältöjä.",
    "A value computed from bytes to compare file contents.",
  ],
  [
    "Idempotence",
    "Idempotenssi",
    "Saman pyynnön uusiminen ei muuta lopputilaa enää ensimmäisen käsittelyn jälkeen.",
    "Repeating the same request has no additional effect on the resulting state.",
  ],
  [
    "Invariant",
    "Aina voimassa oleva ehto",
    "Ehto, joka säilyy jokaisen valmiin tilamuutoksen jälkeen.",
    "A condition that remains true after each completed state change.",
  ],
  [
    "Redirect",
    "Uudelleenohjaus",
    "Ohjaa vanhaan osoitteeseen saapuvan pyynnön uuteen kohteeseen.",
    "Directs a request for an old address to a destination.",
  ],
  [
    "Redirect loop",
    "Ohjaussilmukka",
    "Sama osoite tulee vastaan uudelleen, eikä kohdesivulle päästä.",
    "A route revisits the same address instead of reaching a page.",
  ],
  [
    "CSS",
    "Tyylisäännöt",
    "Määrittää esimerkiksi tekstin koon ja palstan enimmäisleveyden.",
    "Controls presentation such as text size and maximum column width.",
  ],
  [
    "Focus",
    "Kohdistus",
    "Ilmaisee, mihin elementtiin seuraava näppäintoiminto kohdistuu.",
    "Indicates which element receives the next keyboard action.",
  ],
  [
    "Label",
    "Nimilappu",
    "Antaa lomakekentälle käyttäjän ymmärtämän nimen.",
    "Gives a form control a name people can understand.",
  ],
  [
    "Validation",
    "Kelpoisuuden tarkistus",
    "Ratkaisee, täyttääkö syöte sille asetetut ehdot.",
    "Checks whether input meets a set of rules.",
  ],
  [
    "Type narrowing",
    "Tyypin kaventaminen",
    "Ehto rajaa mahdolliset tyypit esimerkiksi tarkistamalla tuloksen lajin.",
    "A check such as testing the result kind limits the possible types.",
  ],
  [
    "Boundary value",
    "Raja-arvo",
    "Arvo, jonka kohdalla toiminta vaihtuu, kuten viimeinen vapaa paikka.",
    "A value at a transition, such as the final available seat.",
  ],
  [
    "CSV",
    "Pilkuilla erotetut arvot",
    "Taulukon tekstimuoto, jossa kenttien erottimena on pilkku.",
    "Tabular text using commas to separate fields.",
  ],
  [
    "Pipeline",
    "Käsittelyketju",
    "Edellisen komennon tulos siirtyy seuraavan käsiteltäväksi.",
    "Passes the output of one command to the next.",
  ],
  [
    "Proxy",
    "Välityspalvelin",
    "Vastaanottaa käyttäjän pyynnön ja voi välittää sen alkuperäpalvelimelle.",
    "Receives a request and can forward it to an origin server.",
  ],
  [
    "TTL",
    "Voimassaoloaika",
    "Ilmaisee sekunteina, kuinka pitkään DNS-vastausta voi käyttää välimuistista.",
    "Indicates how many seconds a DNS answer can be reused from cache.",
  ],
  ["CNAME", "Alias", "DNS-tietue, joka viittaa toiseen nimeen.", "A DNS record that points to another name."],
  [
    "Assertion",
    "Testiväite",
    "Tarkistus, joka epäonnistuu, kun toteuma rikkoo odotusta.",
    "A check that fails when an expectation is violated.",
  ],
  [
    "CI",
    "Jatkuva integraatio",
    "Kehittäjät yhdistävät pieniä muutoksia usein yhteiseen haaraan ja tarkistavat ne automaattisesti.",
    "Developers frequently merge small changes into a shared branch and run automated checks.",
  ],
  [
    "Artifact",
    "Koontituotos",
    "Tietystä lähdeversiosta tuotettu tiedosto, kuten julkaisupaketti.",
    "A file produced from a particular revision, such as a release archive.",
  ],
  [
    "HTTP",
    "Verkkoviestinnän protokolla",
    "Määrittää pyyntöjen ja vastausten merkityksen, mukaan lukien tilakoodit.",
    "Defines request and response semantics, including status codes.",
  ],
  [
    "Parameter",
    "Parametri",
    "SQL-lauseen paikkamerkkiin erikseen sidottava arvo.",
    "A value bound separately to a placeholder in SQL.",
  ],
  [
    "Transaction",
    "Tietokantatapahtuma",
    "Yhtenä kokonaisuutena vahvistettava tai peruttava työkokonaisuus.",
    "A group of operations committed or rolled back together.",
  ],
  [
    "Acceptance criteria",
    "Hyväksymisehdot",
    "Havainnot, joiden perusteella päätetään, täyttääkö työ vaatimukset.",
    "Observable conditions used to decide whether work meets the requirements.",
  ],
  [
    "Merge base",
    "Yhteinen kanta",
    "Haarojen yhteinen lähtöversio, johon kummankin muutoksia verrataan.",
    "A common ancestor used to compare changes on two branches.",
  ],
  [
    "Merge conflict",
    "Yhdistämisristiriita",
    "Git ei voi sovittaa muutoksia automaattisesti yhteen. Ennen ratkaisua tarkista molempien haarojen tarkoitus.",
    "Git cannot combine changes automatically. Understand both branches before resolving the conflict.",
  ],
  [
    "Merge commit",
    "Yhdistämistallennus",
    "Tallennus, jolla on useita vanhempia. Niiden avulla voit tarkistaa, mitä haaroista tuli mukaan.",
    "A commit with multiple parents. Compare them to see what the merge retained.",
  ],
  [
    "Base branch",
    "Kohdehaara",
    "Haara, johon muutosehdotus on tarkoitus yhdistää.",
    "The branch a pull request proposes to change.",
  ],
  [
    "Head branch",
    "Lähdehaara",
    "Haara, joka sisältää ehdotetut muutokset.",
    "The branch containing the proposed changes.",
  ],
  [
    "Regression",
    "Toiminnan rikkoutuminen",
    "Aiemmin toiminut ominaisuus lakkaa toimimasta muutoksen seurauksena.",
    "A change breaks behaviour that previously worked.",
  ],
  [
    "Review",
    "Katselmointi",
    "Muutoksen vertailu sovittuihin ehtoihin ja perustellun palautteen antaminen.",
    "Checking a change against agreed requirements and giving reasoned feedback.",
  ],
  [
    "Check",
    "Tarkistus",
    "Tiettyyn versioon kohdistettu koe, jolla on rajattu tavoite ja tulos.",
    "A test with a defined scope and a result tied to a particular version.",
  ],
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
/** Stable anchor id for a glossary term. Kept for legacy `/sanasto#<id>` links. */
export const termId = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export const termById = new Map(terms.map((term) => [termId(term[0]), term]));

const concepts: Record<string, string[]> = {
  "ai-evidence": ["Check", "Snapshot"],
  "ai-prompt": ["Acceptance criteria"],
  "ai-context": ["Baseline", "Diff"],
  "ai-check": ["Validation", "Review"],
  "ai-data": ["Snapshot", "Boundary value"],
  "ai-project": ["Acceptance criteria", "Review"],
  "codex-scope": ["Repository", "Branch"],
  "codex-trace": ["Terminal", "Exit code"],
  "codex-rules": ["Assertion", "Acceptance criteria"],
  "codex-repair": ["Boundary value", "Validation"],
  "codex-review": ["Regression", "Review", "CI"],
  "codex-project": ["Idempotence", "Rollback", "Artifact"],
  "container-scope": ["Container"],
  "container-user": ["Container", "Terminal"],
  "container-port": ["Port mapping", "HTTP"],
  "container-probe": ["Health check", "Exit code"],
  "container-log": ["HTTP", "Health check"],
  "container-demo": ["Container", "Port mapping"],
  "gate-repro": ["CI", "CD", "Exit code"],
  "gate-check": ["Assertion", "Validation"],
  "gate-artifact": ["Artifact", "Digest"],
  "gate-approval": ["Preview", "Deploy"],
  "gate-rollback": ["Rollback", "Health check"],
  "gate-demo": ["Review", "CD"],
  "restore-log": ["Snapshot"],
  "restore-snapshot": ["Snapshot", "Baseline"],
  "restore-audit": ["Invariant"],
  "restore-replay": ["Idempotence", "Transaction"],
  "restore-time": ["RPO", "RTO"],
  "restore-demo": ["Snapshot", "RTO"],
  "shift-repro": ["HTTP", "Commit"],
  "shift-validate": ["Validation", "HTTP"],
  "shift-version": ["Optimistic concurrency", "Parameter"],
  "shift-ui": ["Status message", "HTTP"],
  "shift-package": ["Artifact", "Exit code"],
  "shift-demo": ["Optimistic concurrency", "Assertion"],
  "loan-repro": ["HTTP", "Diff"],
  "loan-validate": ["Validation", "Assertion"],
  "loan-atomic": ["Transaction", "Rollback"],
  "loan-ui": ["Status message", "HTTP"],
  "loan-package": ["Artifact", "Commit"],
  "loan-demo": ["Invariant", "Transaction"],
  "board-brief": ["Acceptance criteria", "Fragment"],
  "board-state": ["Fragment", "Validation"],
  "board-filter": ["Regression"],
  "board-view": ["Status message", "Focus"],
  "board-history": ["Fragment", "Link target"],
  "board-demo": ["Acceptance criteria", "Focus"],
  "inventory-scope": ["Baseline"],
  "inventory-read": ["Terminal", "Baseline"],
  "inventory-index": ["Digest"],
  "inventory-diff": ["Diff", "Baseline"],
  "inventory-exit": ["Exit code"],
  "inventory-demo": ["Regression", "Exit code"],
  "ledger-spec": ["Invariant"],
  "ledger-input": ["Validation"],
  "ledger-retry": ["Idempotence"],
  "ledger-cancel": ["Idempotence", "Invariant"],
  "ledger-replay": ["Invariant", "Assertion"],
  "ledger-demo": ["Acceptance criteria", "Idempotence"],
  "routes-scope": ["Redirect", "Link target"],
  "routes-parse": ["Validation", "Redirect"],
  "routes-map": ["Redirect"],
  "routes-walk": ["Redirect loop"],
  "routes-gate": ["Exit code", "Assertion"],
  "routes-demo": ["Redirect loop", "Acceptance criteria"],
  semantics: ["HTML", "Link target"],
  layout: ["CSS"],
  keyboard: ["Focus"],
  forms: ["Label", "Focus"],
  reflow: ["CSS", "Label"],
  "audit-web": ["Focus", "Acceptance criteria"],
  contract: ["Validation"],
  "parse-seats": ["Validation", "Boundary value"],
  "result-type": ["Type narrowing"],
  guard: ["Boundary value"],
  "render-result": ["Label", "Type narrowing"],
  matrix: ["Boundary value", "Regression"],
  workspace: ["Terminal", "CSV"],
  "ps-rows": ["CSV", "Pipeline"],
  "awk-rows": ["CSV", "Terminal"],
  "clean-data": ["Validation", "CSV"],
  "compare-tools": ["Diff", "CSV"],
  "report-data": ["Acceptance criteria", "CSV"],
  "dns-map": ["DNS"],
  records: ["CNAME", "DNS"],
  "proxy-mode": ["Proxy"],
  "ttl-clock": ["TTL", "DNS"],
  "domain-plan": ["Deploy", "CNAME"],
  "dns-incident": ["Rollback", "TTL"],
  spec: ["Acceptance criteria"],
  "red-test": ["Assertion", "Regression"],
  "green-test": ["Boundary value", "Assertion"],
  automation: ["CI", "Check"],
  "release-gate": ["Artifact", "Preview"],
  rollback: ["Rollback", "Deploy"],
  "api-contract": ["HTTP"],
  schema: ["Validation", "Transaction"],
  binding: ["Parameter"],
  atomic: ["Transaction", "HTTP"],
  restore: ["Transaction", "Rollback"],
  "api-test": ["Assertion", "Transaction"],
  brief: ["Acceptance criteria", "Commit"],
  reproduce: ["Regression", "Link target"],
  patch: ["Diff", "Commit"],
  acceptance: ["Boundary value", "Focus"],
  "release-plan": ["Artifact", "Rollback"],
  defence: ["Acceptance criteria", "Review"],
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
  "team-base": ["Repository", "Commit"],
  parallel: ["Branch", "Merge base"],
  conflict: ["Merge conflict", "Merge base"],
  resolve: ["Merge conflict", "Staging area"],
  "verify-merge": ["Merge commit", "Diff"],
  handover: ["Review", "Merge commit"],
  scope: ["Pull request", "Base branch", "Head branch"],
  inspect: ["Regression", "Diff", "Link target"],
  feedback: ["Review", "Regression"],
  revision: ["Head branch", "Diff"],
  checks: ["Check", "Commit"],
  decision: ["Review", "Check", "Regression"],
};

/** Concept names referenced by each lesson id. */
export const lessonConcepts: Record<string, string[]> = concepts;

export interface ResolvedConcept {
  id: string;
  term: GlossaryTerm;
}

/**
 * Resolve a lesson id to glossary rows with their stable anchor ids.
 * Throws on an unknown concept so a typo cannot silently drop a lesson link.
 */
export function termIdsByLesson(id: string): ResolvedConcept[] {
  return (concepts[id] ?? []).map((name) => {
    const term = terms.find((row) => row[0] === name);
    if (!term) throw Error("Unknown glossary concept: " + name);
    return { id: termId(term[0]), term };
  });
}

/** Resolve glossary concept names to rows, preserving the given order. */
export function resolveConcepts(names: readonly string[]): ResolvedConcept[] {
  return names.map((name) => {
    const term = terms.find((row) => row[0] === name);
    if (!term) throw Error("Unknown glossary concept: " + name);
    return { id: termId(term[0]), term };
  });
}

export function conceptForLesson(id: string): GlossaryTerm[] {
  return (concepts[id] ?? []).map((name) => {
    const term = terms.find((row) => row[0] === name);
    if (!term) throw Error("Unknown glossary concept: " + name);
    return term;
  });
}

export function glossaryTerm(lang: Lang, term: GlossaryTerm) {
  return lang === "fi" ? term[1] : term[0];
}
