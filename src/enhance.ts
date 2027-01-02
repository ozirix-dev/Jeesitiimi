import { labs } from "./lib/labs";
import type { Lang } from "./config/site";
import { search, norm, type Entry } from "./lib/search";

let lang: Lang;
let fi: boolean;
function audio() {
  const tools = document.querySelector<HTMLElement>(".tools");
  const rich = document.querySelector<HTMLElement>(".rich");
  if (!tools || !rich) return;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  const start = tools.querySelector<HTMLButtonElement>("[data-read]")!;
  const stop = tools.querySelector<HTMLButtonElement>("[data-stop]")!;
  const note = tools.querySelector("span")!;
  const synth = window.speechSynthesis;
  let session = 0;
  function end() {
    session++;
    synth.cancel();
    start.disabled = false;
    stop.disabled = true;
    note.textContent = "";
  }
  tools.hidden = false;
  stop.onclick = end;
  window.addEventListener("pagehide", end);
  start.onclick = () => {
    end();
    const voice = synth
      .getVoices()
      .filter((v) => v.lang.toLowerCase().split(/[-_]/)[0] === lang)
      .sort(
        (a, b) =>
          Number(b.localService) - Number(a.localService) ||
          Number(/heidi/i.test(b.name)) - Number(/heidi/i.test(a.name)),
      )[0];
    if (!voice) {
      note.textContent = fi
        ? "Suomenkielistä ääntä ei löytynyt. Tarkista laitteen puheasetukset."
        : "No English voice available. Check your speech settings.";
      return;
    }
    const parts: string[] = [];
    for (const node of rich.querySelectorAll("h2,h3,p,li")) {
      if (node.closest("details,pre")) continue;
      if (/^(lisätietoa|lähteet|references)/i.test(node.textContent ?? "")) break;
      parts.push(node.textContent ?? "");
    }
    const id = session;
    start.disabled = true;
    stop.disabled = false;
    note.textContent = voice.name;
    function read() {
      if (id !== session) return;
      const text = parts.shift();
      if (!text) {
        end();
        return;
      }
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.onend = read;
      u.onerror = () => {
        if (id === session) {
          end();
          note.textContent = fi ? "Toisto keskeytyi." : "Playback stopped.";
        }
      };
      synth.speak(u);
    }
    read();
  };
}
function copyButtons() {
  const blocks = document.querySelectorAll<HTMLPreElement>("pre");
  if (blocks.length && "ResizeObserver" in window) {
    const resize = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        if (target.scrollWidth > target.clientWidth) target.setAttribute("tabindex", "0");
        else target.removeAttribute("tabindex");
      }
    });
    blocks.forEach((block) => resize.observe(block));
  }
  document.querySelectorAll("pre code").forEach((code) => {
    if (code.classList.contains("language-diff")) return;
    const button = document.createElement("button"),
      status = document.createElement("span");
    button.textContent = fi ? "Kopioi" : "Copy";
    status.setAttribute("role", "status");
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(code.textContent ?? "");
        status.textContent = fi ? " Kopioitu" : " Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        status.textContent = fi ? " Teksti valittu. Paina Ctrl+C." : " Text selected. Press Ctrl+C.";
      }
    };
    code.parentElement!.before(button, status);
  });
}
function progress() {
  const key = "jeesitiimi.study.v1";
  const article = document.querySelector<HTMLElement>("[data-course]");
  const course = article?.dataset.course;
  const lesson = article?.dataset.lesson;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-step]"));
  let saved: string[] = [],
    last = "",
    recent: string[] = [],
    enabled = false;
  const valid = (value: unknown): value is string =>
    typeof value === "string" && /^[a-z0-9-]{1,80}$/.test(value);
  function loadSaved() {
    enabled = false;
    saved = [];
    last = "";
    recent = [];
    try {
      const data = JSON.parse(localStorage.getItem(key) ?? "null");
      if (Array.isArray(data?.done) && data.done.every(valid)) {
        saved = [...new Set<string>(data.done)];
        last = valid(data.last) ? data.last : "";
        recent = Array.isArray(data.recent) ? data.recent.filter(valid) : last ? [last] : [];
        enabled = true;
      }
    } catch {
      /* Missing or blocked storage must never prevent reading. */
    }
    for (const tally of document.querySelectorAll<HTMLElement>("[data-tally]")) {
      const ids = tally.dataset.tally!.split(" ");
      const completed = ids.filter((id) => saved.includes(id)).length;
      tally.hidden = !enabled;
      tally.textContent = enabled
        ? completed + " / " + ids.length + (fi ? " jaksoa tehty" : " lessons completed")
        : "";
    }
    for (const a of document.querySelectorAll<HTMLAnchorElement>("[data-resume]")) {
      a.hidden = !enabled || a.dataset.resume !== last;
    }
  }
  loadSaved();
  window.addEventListener("storage", (event) => {
    if (event.key !== key && event.key !== null) return;
    loadSaved();
    if (course) {
      remember.checked = enabled;
      refresh(false);
    }
  });
  if (!course) return;
  const panel = document.querySelector<HTMLElement>(".progress")!;
  const remember = document.querySelector<HTMLInputElement>("#remember")!;
  const done = document.querySelector<HTMLInputElement>("#complete");
  const clear = document.querySelector<HTMLButtonElement>("#clear")!;
  const output = panel.querySelector("output")!;
  const resume = document.querySelector<HTMLAnchorElement>("[data-continue]");
  const step = (id: string) => links.find((a) => a.dataset.step === id);
  const previous = step(last) ?? recent.map(step).find(Boolean);
  if (enabled && !lesson && previous && location.hash === "#resume") {
    location.replace(previous.href);
    return;
  }
  panel.hidden = false;
  remember.checked = enabled;
  function refresh(write: boolean) {
    let failed = false;
    if (remember.checked && write) {
      try {
        if (lesson) {
          recent = [lesson, ...recent.filter((id) => !step(id))].slice(0, 20);
          last = lesson;
        }
        localStorage.setItem(key, JSON.stringify({ done: saved, last, recent }));
        enabled = true;
      } catch {
        failed = true;
        remember.checked = false;
      }
    }
    if (done) done.checked = saved.includes(lesson!);
    clear.hidden = !enabled;
    for (const link of links) link.classList.toggle("done", saved.includes(link.dataset.step!));
    if (resume) {
      const target = step(last) ?? recent.map(step).find(Boolean);
      resume.hidden = !enabled || !target;
      if (target) {
        resume.href = target.href;
        resume.textContent = (fi ? "Jatka" : "Resume") + " · " + target.textContent + " →";
      }
    }
    output.textContent = failed
      ? fi
        ? "Tallennus ei onnistu. Voit jatkaa ilman sitä."
        : "Storage unavailable. You can still continue."
      : links.filter((a) => a.classList.contains("done")).length +
        " / " +
        links.length +
        (fi ? " tehty" : " completed") +
        (remember.checked ? "" : fi ? " · Ei tallennusta" : " · Not saved");
  }
  function reset() {
    if (
      !confirm(
        fi
          ? "Poistetaanko kaikkien kurssien eteneminen tästä selaimesta?"
          : "Clear progress for all courses in this browser?",
      )
    ) {
      remember.checked = enabled;
      return;
    }
    try {
      localStorage.removeItem(key);
      enabled = remember.checked = false;
      saved = [];
      recent = [];
      last = "";
      refresh(false);
    } catch {
      remember.checked = enabled;
      output.textContent = fi ? "Tyhjennys epäonnistui." : "Could not clear storage.";
    }
  }
  remember.onchange = () => (remember.checked ? refresh(true) : reset());
  clear.onclick = reset;
  if (done && lesson)
    done.onchange = () => {
      saved = saved.filter((id) => id !== lesson);
      if (done.checked) saved.push(lesson);
      refresh(true);
    };
  refresh(Boolean(lesson));
}
async function setupSearch(alternate: HTMLAnchorElement | null) {
  const input = document.querySelector<HTMLInputElement>("#query");
  if (!input) return;
  const select = document.querySelector("select")!,
    count = document.querySelector("#count")!,
    list = document.querySelector("#results")!;
  const params = new URLSearchParams(location.search);
  const offline = document.getElementById("offline-index");
  input.value = params.get("q") ?? "";
  select.value = params.get("type") ?? "";
  input.form!.onsubmit = (e) => e.preventDefault();
  function syncSearch() {
    const q = input!.value.trim();
    const url = new URL(location.href);
    url.search = "";
    if (q) url.searchParams.set("q", q);
    if (select.value) url.searchParams.set("type", select.value);
    if (!offline) history.replaceState(null, "", url);
    if (alternate) {
      const target = new URL(alternate.href);
      const page = target.searchParams.get("p");
      target.search = url.search;
      if (offline && page) target.searchParams.set("p", page);
      alternate.href = target.href;
    }
    return q;
  }
  input.oninput = select.onchange = syncSearch;
  syncSearch();
  try {
    let index: Entry[];
    if (offline) {
      index = JSON.parse(offline.textContent!)[lang];
    } else if (import.meta.env.DEV) {
      const { pages } = await import("./app/router");
      index = (await import("./lib/search")).searchIndex(pages, lang);
    } else {
      index = await (await fetch("/search-" + lang + ".json")).json();
    }
    function update() {
      const q = syncSearch();
      const items = (q ? search(index, q) : select.value ? index : []).filter(
        (x) => !select.value || select.value === x.type,
      );
      const unit = fi
        ? (items.length === 1 ? "osuma" : "osumaa")
        : (items.length === 1 ? "result" : "results");
      count.textContent =
        !q && !select.value
          ? ""
          : items.length
            ? items.length + " " + unit
            : fi
              ? "Ei osumia. Kokeile lyhyempää hakusanaa."
              : "No matches. Try a shorter search.";
      list.replaceChildren(
        ...items.map((x) => {
          const a = document.createElement("a");
          a.href = offline ? "?p=" + x.path : x.path;
          const title = document.createElement("strong"),
            label = document.createElement("small");
          const kind = fi
            ? {
                course: "Kurssi",
                lesson: "Oppitunti",
                article: "Opas",
                glossary: "Sanasto",
                "wiki-concept": "Wiki",
              }
            : {
                course: "Course",
                lesson: "Lesson",
                article: "Guide",
                glossary: "Glossary",
                "wiki-concept": "Wiki",
              };
          title.textContent = x.title;
          label.textContent = (kind[x.type as keyof typeof kind] ?? "") + " →";
          const info = document.createElement("span"),
            description = document.createElement("span");
          description.className = "result-description";
          description.textContent = x.description;
          info.append(title, description);
          a.append(info, label);
          return a;
        }),
      );
    }
    input.oninput = select.onchange = update;
    update();
  } catch {
    count.textContent = fi ? "Hakua ei voitu ladata." : "Could not load search.";
  }
}
async function setupWikiFilter() {
  const input = document.querySelector<HTMLInputElement>("#wiki-query");
  const count = document.querySelector<HTMLElement>("[data-wiki-count]");
  if (!input || !count) return;
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-wiki-item]"));
  const groups = Array.from(document.querySelectorAll<HTMLElement>(".wiki-letter-group"));
  const letters = Array.from(document.querySelectorAll<HTMLElement>(".wiki-letters li"));
  const total = items.length;
  const noun = fi ? " käsitettä" : " concepts";
  function apply() {
    const query = norm(input!.value);
    const words = query.split(" ").filter(Boolean);
    let shown = 0;
    for (const item of items) {
      const haystack = item.dataset.search ?? "";
      const match = words.every((word) => haystack.includes(word));
      item.hidden = !match;
      if (match) shown++;
    }
    for (const group of groups)
      group.hidden = !group.querySelector<HTMLElement>("[data-wiki-item]:not([hidden])");
    for (const letter of letters) {
      const anchor = letter.querySelector("a")?.getAttribute("href")?.slice(1);
      const group = anchor ? document.getElementById(decodeURIComponent(anchor)) : null;
      letter.hidden = Boolean(group?.hidden);
    }
    count!.textContent = words.length
      ? shown + " / " + total + noun
      : total + noun;
  }
  input.addEventListener("input", apply);
  apply();
  // The static total already states the count; keep the live region empty until
  // the user actually filters, so the number is not announced twice on load.
  if (!input.value) count!.textContent = "";
}

export function enhance() {
  lang = document.documentElement.lang === "en" ? "en" : "fi";
  fi = lang === "fi";
  document.querySelectorAll<HTMLDetailsElement>("header .compact-menu, header .missing").forEach((menu) => {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (menu.open && e.target instanceof Node && !menu.contains(e.target)) menu.open = false;
    });
    menu.addEventListener("focusout", (e) => {
      if (e.relatedTarget instanceof Node && !menu.contains(e.relatedTarget)) menu.open = false;
    });
  });
  const alternate = document.querySelector<HTMLAnchorElement>(".language a");
  if (alternate) {
    const syncAnchor = () => {
      alternate.hash = document.getElementById(location.hash.slice(1)) ? location.hash : "";
    };
    window.addEventListener("hashchange", syncAnchor);
    syncAnchor();
  }
  document.querySelectorAll(".evidence").forEach((group) => {
    const checks = Array.from(group.querySelectorAll<HTMLInputElement>("input"));
    const score = group.querySelector("output")!;
    const handover = group.querySelector<HTMLAnchorElement>("a[download]");
    const update = () => {
      score.textContent =
        (fi ? "Osoitettu" : "Demonstrated") +
        " " +
        checks.filter((x) => x.checked).length +
        " / " +
        checks.length;
      if (handover) {
        const documentText = [
          "# " + document.querySelector("h1")!.textContent,
          "",
          fi ? "## Ympäristö ja testattu versio" : "## Environment and tested version",
          "",
          fi ? "## Toisto-ohje" : "## Reproduction steps",
          "",
          fi ? "## Oma arvio" : "## Self-assessment",
          "",
          checks
            .map((box) => "- [" + (box.checked ? "x" : " ") + "] " + box.parentElement!.textContent?.trim())
            .join("\n"),
          "",
          fi ? "## Odotukset ja havainnot" : "## Expectations and observations",
          "",
          fi ? "| Koe | Odotus | Havainto | Päätös |" : "| Test | Expected | Observed | Decision |",
          "| --- | --- | --- | --- |",
          "| | | | |",
          "",
          fi ? "## Rajaukset ja jatkotoimet" : "## Limitations and follow-up",
        ];
        handover.href =
          "data:text/markdown;charset=utf-8," + encodeURIComponent(documentText.join("\n") + "\n");
        handover.hidden = false;
      }
    };
    group.addEventListener("change", update);
    update();
    score.hidden = false;
  });
  labs(fi);
  progress();
  copyButtons();
  audio();
  void setupSearch(alternate);
  void setupWikiFilter();
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
}
