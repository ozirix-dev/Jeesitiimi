import { courses, coursePath, type Lang } from "./config/site";
import { search, type Entry } from "./lib/search";

let lang: Lang;
let fi: boolean;
function audio() {
  const tools = document.querySelector<HTMLElement>(".tools");
  const rich = document.querySelector<HTMLElement>(".rich");
  if (!tools || !rich) return;
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    tools.hidden = false;
    tools.textContent = fi ? "Selain ei tue kuuntelua." : "Speech is unavailable in this browser.";
    return;
  }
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
  document.querySelectorAll("pre code").forEach((code) => {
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
  let saved: string[] = [],
    last = "",
    enabled = false;
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "null");
    if (Array.isArray(data?.done) && data.done.every((id: unknown) => typeof id === "string")) {
      saved = data.done;
      last = typeof data.last === "string" ? data.last : "";
      enabled = true;
    }
  } catch {
    /* Storage is optional. */
  }
  const resume = document.querySelector<HTMLAnchorElement>("[data-resume]");
  const slug = courses.find((c) => c.order.includes(last));
  if (resume && slug && enabled) {
    const path = coursePath(lang, slug);
    const target = document.querySelector<HTMLAnchorElement>("a.course[href='" + path + "']");
    if (target) {
      resume.href = path + "#resume";
      resume.textContent = (fi ? "Jatka: " : "Resume: ") + slug[lang][1] + " →";
      resume.hidden = false;
    }
  }
  const panel = document.querySelector<HTMLElement>(".progress");
  if (!panel) return;
  const lesson = document.querySelector<HTMLElement>("[data-lesson]")?.dataset.lesson;
  const remember = document.querySelector<HTMLInputElement>("#remember")!;
  const done = document.querySelector<HTMLInputElement>("#complete");
  const clear = document.querySelector<HTMLButtonElement>("#clear")!;
  const output = panel.querySelector("output")!;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-step]"));
  const previous = links.find((a) => a.dataset.step === last);
  if (enabled && !lesson && previous && location.hash === "#resume") {
    location.replace(previous.href);
    return;
  }
  panel.hidden = false;
  remember.checked = enabled;
  function refresh() {
    const failed = fi
      ? "Tallennus ei onnistu. Voit jatkaa ilman sitä."
      : "Storage unavailable. You can still continue.";
    output.textContent = "";
    if (remember.checked) {
      try {
        localStorage.setItem(key, JSON.stringify({ done: saved, last: lesson ?? last }));
      } catch {
        output.textContent = failed;
        remember.checked = false;
      }
    }
    if (done) done.checked = saved.includes(lesson!);
    clear.hidden = !remember.checked;
    for (const link of links) link.classList.toggle("done", saved.includes(link.dataset.step!));
    if (output.textContent !== failed)
      output.textContent =
        links.filter((a) => a.classList.contains("done")).length +
        " / " +
        links.length +
        (fi ? " tehty" : " completed") +
        (remember.checked ? "" : fi ? " · Ei tallennusta" : " · Not saved");
  }
  function reset() {
    if (
      !confirm(
        fi
          ? "Poistetaanko molempien kurssien eteneminen tästä selaimesta?"
          : "Clear both courses in this browser?",
      )
    ) {
      remember.checked = true;
      return;
    }
    try {
      localStorage.removeItem(key);
      remember.checked = false;
      saved = [];
      last = "";
      refresh();
    } catch {
      output.textContent = fi ? "Tyhjennys epäonnistui." : "Could not clear storage.";
    }
  }
  remember.onchange = () => (remember.checked ? refresh() : reset());
  clear.onclick = reset;
  if (done && lesson)
    done.onchange = () => {
      saved = saved.filter((id) => id !== lesson);
      if (done.checked) saved.push(lesson);
      refresh();
    };
  refresh();
}
async function setupSearch() {
  const input = document.querySelector<HTMLInputElement>("#query");
  if (!input) return;
  const select = document.querySelector("select")!,
    count = document.querySelector("#count")!,
    list = document.querySelector("#results")!;
  const params = new URLSearchParams(location.search);
  input.value = params.get("q") ?? "";
  select.value = params.get("type") ?? "";
  input.form!.onsubmit = (e) => e.preventDefault();
  try {
    let index: Entry[];
    if (import.meta.env.DEV) {
      const { pages } = await import("./app/router");
      index = (await import("./lib/search")).searchIndex(pages, lang);
    } else {
      index = await (await fetch("/search-" + lang + ".json")).json();
    }
    function update() {
      const q = input!.value.trim();
      const url = new URL(location.href);
      url.search = "";
      if (q) url.searchParams.set("q", q);
      if (select.value) url.searchParams.set("type", select.value);
      history.replaceState(null, "", url);
      const items = search(index, q).filter((x) => !select.value || select.value === x.type);
      count.textContent = !q
        ? ""
        : items.length
          ? items.length + (fi ? " osumaa" : " results")
          : fi
            ? "Ei osumia. Kokeile lyhyempää hakusanaa."
            : "No matches. Try a shorter search.";
      list.replaceChildren(
        ...items.map((x) => {
          const a = document.createElement("a");
          a.href = x.path;
          const title = document.createElement("strong"),
            label = document.createElement("small");
          const kind = fi
            ? { course: "Kurssi", lesson: "Oppitunti", article: "Opas", glossary: "Sanasto" }
            : { course: "Course", lesson: "Lesson", article: "Guide", glossary: "Glossary" };
          title.textContent = x.title;
          label.textContent = (kind[x.type as keyof typeof kind] ?? "") + " →";
          a.append(title, label);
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
export function enhance() {
  lang = document.documentElement.lang === "en" ? "en" : "fi";
  fi = lang === "fi";
  const menu = document.getElementById("menu")!,
    toggle = document.getElementById("toggle")!;
  toggle.hidden = false;
  toggle.onclick = () => toggle.setAttribute("aria-expanded", String(menu.classList.toggle("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      toggle.click();
      toggle.focus();
    }
  });
  progress();
  copyButtons();
  audio();
  void setupSearch();
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
}
