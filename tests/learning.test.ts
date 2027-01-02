import { mergeCheck } from "../src/lib/merge-check";
import assert from "node:assert/strict";
import test from "node:test";
import { catalog, otherLanguage, lessonFiles } from "../src/lib/catalog";
import { siteContent } from "../src/generated/content.generated";
import { search, searchIndex } from "../src/lib/search";
import { lessonSchema } from "../src/content/schema";
import { languages, courses } from "../src/config/site";
const pages = catalog(siteContent);
const oldPaths = [
  "/",
  "/articles",
  "/miten-apu-etenee",
  "/search",
  "/about",
  "/contact",
  "/tietosuoja",
  "/articles/bitlocker-kysyy-palautusavainta",
  "/articles/chrome-paikallinen-ai-malli-pois-windowsissa",
  "/articles/pienet-windows-ongelmat-mista-aloittaa",
  "/articles/ulkoinen-levy-ei-nay-ensitarkistus",
  "/articles/windows-update-jumissa-mita-voi-kokeilla",
  "/articles/epailyttava-selainilmoitus-tai-huijausvaroitus",
  "/articles/miksi-tietokonehuolto-alkaa-perustarkistuksesta",
  "/articles/onedrive-kansio-hamaa-mita-tarkistaa",
  "/articles/varmuuskopio-ulkoiselle-levylle-ennen-huoltoa",
  "/articles/windows-ei-kaynnisty-normaalisti",
  "/articles/mita-voit-kokeilla-itse-kun-windows-kone-on-hidas",
  "/articles/levytila-loppuu-mita-voi-poistaa-ja-mita-ei",
  "/articles/milloin-tietokoneen-kanssa-pitaa-pysahtya",
  "/articles/mita-varmuuskopio-tarkoittaa-ennen-huoltoa",
];
test("21 retained addresses and complete independent courses", () => {
  for (const path of oldPaths)
    assert.ok(
      pages.some((p) => p.path === path),
      path,
    );
  for (const l of languages) {
    const local = pages.filter((p) => p.lang === l);
    assert.ok(local.filter((p) => p.type === "article").length >= 14);
    assert.equal(
      local.filter((p) => p.type === "course").length,
      courses.filter((c) => l === "fi" || c.englishReady).length,
    );
    for (const course of local.filter((p) => p.type === "course")) {
      const lessons = local.filter((p) => p.type === "lesson" && p.course === course.course);
      assert.deepEqual(
        lessons.map((p) => p.key),
        course.course!.order,
      );
      for (const lesson of lessons) assert.match(lesson.html!, /<details>/);
    }
  }
});
test("language pairs and shared exercise code", () => {
  const examples = (s = "") => s.match(/<pre\b[^>]*>[\s\S]+?<\/pre>/g) ?? [];
  assert.ok(examples(pages.find((p) => p.key === "verify-merge")!.html).length >= 3);
  for (const p of pages) {
    const pair = otherLanguage(p, pages);
    if (
      !pair &&
      p.lang === "fi" &&
      ((p.type === "article" && !oldPaths.includes(p.path)) || (p.course && !p.course.englishReady))
    )
      continue;
    assert.ok(pair, p.path);
    if (p.check) {
      assert.equal(p.check.answer, pair.check?.answer);
      assert.equal(p.sample, pair.sample);
    }
    assert.equal(otherLanguage(pair, pages), p);
    if (p.type === "lesson") assert.deepEqual(examples(p.html), examples(pair.html));
  }
});
test("incomplete or duplicated content cannot silently ship", () => {
  const lessons = siteContent.lessons;
  assert.throws(() => catalog({ ...siteContent, lessons: lessons.slice(1) }));
  assert.throws(() => catalog({ ...siteContent, lessons: [...lessons, lessons[0]] }));
  assert.throws(() =>
    catalog({ ...siteContent, articles: [...siteContent.articles, siteContent.articles[0]] }),
  );
  const fiOnly = catalog(
    { ...siteContent, lessons: lessons.filter((l) => l.lang === "fi") },
    courses.map((c) => ({ ...c, englishReady: false })),
  );
  const page = fiOnly.find((p) => p.type === "lesson")!;
  assert.equal(otherLanguage(page, fiOnly), undefined);
});
test("course languages are independent and incomplete releases fail closed", () => {
  for (const active of courses) {
    const config = courses.map((c) => ({ ...c, englishReady: c === active }));
    const files = lessonFiles(config);
    assert.deepEqual(
      files.filter((f) => f.lang === "en").map((f) => f.id),
      active.order,
    );
    const lessons = siteContent.lessons.filter((l) => l.lang === "fi" || active.order.includes(l.id));
    if (active.englishReady) {
      const partial = catalog({ ...siteContent, lessons }, config);
      assert.equal(partial.filter((p) => p.lang === "en" && p.type === "course").length, 1);
      const index = searchIndex(partial, "en");
      assert.ok(
        !index.some((e) => courses.some((c) => c !== active && e.path.startsWith("/en/courses/" + c.en[0]))),
      );
    }
    assert.throws(() => catalog({ ...siteContent, lessons: lessons.filter((l) => l.lang === "fi") }, config));
  }
});
test("practice questions have three distinct choices and real feedback", () => {
  const lesson = siteContent.lessons[0];
  for (const item of siteContent.lessons) lessonSchema.parse(item);
  for (const change of [
    { answer: 3 },
    { options: [] },
    { options: Array(3).fill(["Same", "Same feedback"]) },
  ])
    assert.throws(() => lessonSchema.parse({ ...lesson, check: { ...lesson.check, ...change } }));
  assert.throws(() => lessonSchema.parse({ ...lesson, status: "draft" }));
  assert.ok(siteContent.lessons.find((l) => l.id === "prepare")?.sample?.includes("<h1>"));
});
test("search points to the exact term in either language", () => {
  for (const lang of languages) {
    const index = searchIndex(pages, lang);
    for (const [q, anchor] of [
      ["haara", "branch"],
      ["branch", "branch"],
      ["nimipalvelu", "dns"],
      ["pull request", "pull-request"],
    ]) {
      assert.ok(search(index, q)[0].path.endsWith("#" + anchor), lang + " / " + q);
    }
    assert.equal(search(index, "ei").length, 0);
  }
});
const cases = {
  fi: [
    ["BitLocker", "bitlocker"],
    ["ulkoinen levy ei näy", "ulkoinen-levy"],
    ["Windows ei käynnisty", "windows-ei-kaynnisty"],
    ["levytila loppuu", "levytila-loppuu"],
    ["Windows Update jumissa", "windows-update"],
    ["OneDrive", "onedrive"],
    ["Chrome", "chrome-paikallinen"],
    ["Tee harjoituskansio", "/kansio"],
    ["Vertaa kahta versiota", "muutosten-vertailu"],
    ["Julkaise Cloudflare Pagesissa", "/cloudflare"],
    ["kone on hidas", "windows-kone-on-hidas"],
    ["levy ei näy", "ulkoinen-levy"],
    ["varmuuskopio ulkoiselle", "varmuuskopio-ulkoiselle"],
    ["uusi haara", "katselmointi"],
    ["selainilmoitus", "epailyttava"],
    ["kaynnisty", "windows-ei-kaynnisty"],
    ["haara", "sanasto"],
    ["Githb", "github"],
    ["qzx543", ""],
    ["pastakastike", ""],
  ],
  en: [
    ["BitLocker", "bitlocker"],
    ["External drive not showing up", "external-drive"],
    ["Windows will not start", "windows-startup"],
    ["Running out of disk space", "disk-space"],
    ["Windows Update", "windows-update"],
    ["OneDrive", "onedrive"],
    ["Chrome", "chrome-local-ai"],
    ["Create a practice folder", "/folder"],
    ["Compare two versions", "compare-changes"],
    ["Publish with Cloudflare", "/cloudflare"],
    ["slow PC", "slow-windows"],
    ["disk space", "disk-space"],
    ["backup", "backup-basics"],
    ["fake warnings", "browser-alert"],
    ["Git commit", "/git"],
    ["branch", "glossary"],
    ["commit", "glossary"],
    ["Githb", "github"],
    ["qzx543", ""],
    ["tiramisu", ""],
  ],
};
for (const lang of languages)
  test("search relevance " + lang, () => {
    const index = searchIndex(pages, lang);
    const failures: string[] = [];
    cases[lang].forEach(([q, target], i) => {
      // Only test destinations included in this language's build.
      if (
        lang === "en" &&
        courses.some(
          (c) =>
            !c.englishReady &&
            (c.id === "local"
              ? ["/folder", "compare-changes", "/git"]
              : c.id === "publish"
                ? ["/cloudflare", "github"]
                : []
            ).includes(target),
        )
      )
        return;
      const hits = search(index, q);
      if (target ? !hits.slice(0, i < 10 ? 1 : 3).some((h) => h.path.includes(target)) : hits.length > 0)
        failures.push(q + " => " + hits.slice(0, 3).map((h) => h.path));
      if (i === 1 || i === 2) assert.ok(!hits.some((h) => h.path.includes("chrome-")));
    });
    assert.deepEqual(failures, []);
  });

test("the two advanced courses have separate six-lesson paths and final assessments", () => {
  for (const [id, final] of [
    ["team", "handover"],
    ["review-lab", "decision"],
  ]) {
    const course = courses.find((c) => c.id === id)!;
    assert.equal(course.order.length, 6);
    assert.equal(course.order.at(-1), final);
    for (const lang of languages) {
      if (lang === "en" && !course.englishReady) continue;
      const lessons = pages.filter((p) => p.type === "lesson" && p.course === course && p.lang === lang);
      assert.equal(lessons.length, 6);
      const index = searchIndex(pages, lang);
      assert.equal(
        search(index, course[lang][1])[0].path,
        "/" + (lang === "fi" ? "kurssit/" : "en/courses/") + course[lang][0],
      );
      for (const lesson of lessons) assert.ok(index.some((e) => e.path === lesson.path));
    }
  }
  for (const c of courses) {
    if (c.nextCourse) assert.ok(courses.some((other) => other.id === c.nextCourse && c.id !== other.id));
  }
});
test("merge practice rejects a one-sided resolution, incorrect syntax and pasted markers", () => {
  for (const [input, expected] of [
    ["start=10:30 | gate=B", "correct"],
    ["start=09:00 | gate=A", "both"],
    ["start=09:00 | gate=B", "time"],
    ["start=10:30 | gate=A", "gate"],
    ["start=10:30 | gate=b", "format"],
    ["start=10:30 | gate=B ", "format"],
    ["<<<<<<< HEAD", "format"],
    ["start=10:30 | gate=B\nstart=10:30 | gate=A", "format"],
    ["", "format"],
  ])
    assert.equal(mergeCheck(input), expected, input);
});

test("each professional course pairs six lessons and a shared exercise across languages", () => {
  const ids = ["web", "logic", "shell", "network", "quality", "service", "project"];
  for (const id of ids) {
    const course = courses.find((c) => c.id === id)!;
    assert.ok(course.file, id);
    assert.equal(course.order.length, 6);
    const entries = pages.filter((p) => p.course === course);
    assert.equal(entries.length, course.englishReady ? 14 : 7);
    for (const entry of entries.filter((p) => p.type === "course")) {
      assert.equal(search(searchIndex(pages, entry.lang), entry.title)[0].path, entry.path);
    }
    for (const entry of entries) {
      assert.ok(entry.exercise?.trim(), entry.path);
      assert.equal(entry.exercise, siteContent.exercises[course.file]);
      if (course.englishReady) assert.equal(entry.exercise, otherLanguage(entry, pages)?.exercise);
      if (entry.key === course.order.at(-1))
        assert.match(entry.html!, /Itsenäinen näyttö|Independent assessment/);
    }
  }
  assert.throws(() => catalog({ ...siteContent, exercises: {} }), /Missing exercise/);
});

test("workshop downloads include the same checks and runtime in starter and solution", () => {
  const workshops = courses.filter((c) => c.runtime);
  assert.deepEqual(
    workshops.map((c) => c.id),
    ["shifts", "loans"],
  );
  for (const course of workshops) {
    const initial = siteContent.exercises[course.file!];
    const solution = siteContent.exercises[course.solution!];
    const checks = (source: string) => source.slice(source.indexOf("def verify(call):"));
    assert.match(initial, /def verify\(call\):/);
    assert.equal(checks(initial), checks(solution));
    for (const code of [initial, solution]) {
      assert.equal(code.match(/def main\(\):/g)?.length, 1);
      assert.ok(code.includes("parser.add_mutually_exclusive_group()"));
      assert.ok(code.includes('if __name__ == "__main__":'));
    }
    assert.ok(!siteContent.exercises[course.runtime!]);
  }
});

test("project starters stay available throughout and solutions belong only to the last lesson", () => {
  const projects = courses.filter((c) => c.solution);
  assert.deepEqual(
    projects.map((c) => c.id),
    ["board", "inventory", "ledger", "routes", "shifts", "loans", "containers", "pipeline", "recovery"],
  );
  for (const c of projects) {
    assert.equal(c.order.length, 6);
    for (const lang of languages) {
      if (lang === "en" && !c.englishReady) continue;
      const entries = pages.filter((p) => p.course === c && p.lang === lang);
      assert.equal(entries.length, 7);
      const index = searchIndex(pages, lang);
      assert.equal(search(index, c[lang][1])[0].path, entries[0].path);
      for (const entry of entries) {
        assert.ok(entry.exercise?.includes("TODO"), entry.path);
        assert.equal(
          entry.solution,
          entry.key === c.order.at(-1) ? siteContent.exercises[c.solution!] : undefined,
          entry.path,
        );
        if (c.englishReady) assert.equal(entry.solution, otherLanguage(entry, pages)?.solution);
      }
      const last = entries.at(-1)!;
      assert.ok(last.solution && !last.solution.includes("TODO"), last.path);
      assert.match(last.html!, /Itsenäinen näyttö|Independent assessment/);
    }
    const exercises = { ...siteContent.exercises, [c.solution!]: siteContent.exercises[c.file!] };
    assert.throws(() => catalog({ ...siteContent, exercises }), /Invalid solution/);
  }
});

test("Windows 11 first aid connects each guide to its own release asset", () => {
  const hub = "/articles/windows-11-ensiapu";
  const englishHub = otherLanguage(pages.find((page) => page.path === hub)!, pages);
  assert.equal(englishHub?.path, "/en/guides/windows-11-first-aid");
  const englishList = englishHub.html ?? "";
  const digital = pages.find((page) => page.path === "/en/guides/digital-first-aid");
  assert.ok(digital?.html?.includes('href="' + englishHub.path + '"'));
  const repo = "https://github.com/ozirix-dev/Windows11-Ohjeet";
  const version = "1.1.1";
  const release = `${repo}/releases/download/v${version}/`;
  const list = pages.find((page) => page.path === hub)?.html ?? "";
  assert.ok(list.includes(`href="${repo}/releases/tag/v${version}"`));
  assert.ok(list.includes(`href="${release}Windows11-Ohjeet-${version}.zip"`));
  assert.ok(englishList.includes(`href="${repo}/releases/tag/v${version}"`));
  assert.ok(englishList.includes(`href="${release}Windows11-Ohjeet-${version}.zip"`));
  const tools = [
    ["windows-11-automaattinen-kirjautuminen", "Roope-Autologin"],
    ["windows-11-hitaus", "01-Hitaus"],
    ["windows-11-jarjestelmatiedostot", "04-Korjaus"],
    ["windows-11-kaynnistyvat-ohjelmat", "02-Kaynnistys"],
    ["windows-11-laitetiedot", "07-Laitetiedot"],
    ["windows-11-levytila", "03-Levytila"],
    ["windows-11-oletusselain", "08-Selain"],
    ["windows-11-paivitykset", "05-Paivitykset"],
    ["windows-11-palautuspiste", "09-Palautuspiste"],
    ["windows-11-ssd", "10-SSD"],
    ["windows-11-verkkoyhteys", "06-Verkko"],
    ["windows-11-tulostin", "11-Tulostin"],
    ["windows-11-bluetooth", "12-Bluetooth"],
    ["windows-11-aani", "13-Aani"],
    ["windows-11-kamera", "14-Kamera"],
    ["windows-11-varmistus", "16-Varmistus"],
    ["windows-11-kuvat", "17-Kuvat"],
    ["windows-11-virustorjunta", "19-Virustorjunta"],
    ["windows-11-palautus", "20-Palautus"],
  ];
  assert.equal(new Set(tools.map(([, name]) => name)).size, 19);
  assert.equal(new Set(tools.map(([slug]) => slug)).size, 19);
  for (const [slug, name] of tools) {
    const guide = pages.find((page) => page.path === "/articles/" + slug);
    assert.ok(guide, slug);
    const html = guide.html ?? "";
    assert.ok(list.includes('href="' + guide.path + '"'), guide.path);
    assert.ok(html.includes('href="' + hub + '"'));
    const matches = [...html.matchAll(/class="win-download" href="([^"]+)"/g)];
    assert.equal(matches.length, 1);
    assert.equal(matches[0][1], release + name + ".cmd", slug);
    const sourcePath = name === "Roope-Autologin" ? "" : "cmd/";
    assert.ok(html.includes(`href="${repo}/blob/v${version}/${sourcePath}${name}.cmd"`), slug);
    const folder = /^1[1-9]|^20/.test(name) ? "ensiapu" : "windows11";
    const extension = folder === "ensiapu" ? ".svg" : ".webp";
    assert.ok(html.includes("/images/" + folder + "/" + name + extension));
    const english = otherLanguage(guide, pages);
    assert.ok(english, slug);
    const translated = english.html ?? "";
    assert.ok(englishList.includes('href="' + english.path + '"'), english.path);
    assert.ok(translated.includes('href="' + englishHub.path + '"'));
    assert.ok(translated.includes('href="/en/contact"'));
    assert.equal(translated.match(/class="win-download"/g)?.length, 1);
    assert.ok(translated.includes(`href="${release}${name}.cmd"`), slug);
    assert.ok(translated.includes(`href="${repo}/blob/v${version}/${sourcePath}${name}.cmd"`), slug);
    assert.ok(translated.includes("Do not bypass security checks"));
    const image = folder === "ensiapu"
      ? "/images/ensiapu/en-" + english.path.split("/").pop() + ".svg"
      : "/images/windows11/" + name + ".webp";
    assert.ok(translated.includes(image), slug);
    if (folder === "windows11") assert.ok(translated.includes("Enlarge the illustration (Finnish)"));
    assert.ok(html.includes("Älä ohita suojausta"));
  }
});

test("Manual guides have illustrations and no command downloads", () => {
  const links = pages.find((p) => p.path === "/articles/digiensiapu")?.html ?? "";
  const windows = pages.find((p) => p.path === "/articles/windows-11-ensiapu")?.html ?? "";
  for (const [slug, image] of [
    ["windows-11-salasana", "15-Salasana"],
    ["windows-11-huijaus", "18-Huijaus"],
    ["android-paivitys", "android-paivitys"],
    ["iphone-varmistus", "iphone-varmistus"],
    ["linux-kopiointi", "linux-kopiointi"],
    ["verkkoturva-kirjautuminen", "verkkoturva-kirjautuminen"],
    ["tekoaly-tarkistus", "tekoaly-tarkistus"],
  ]) {
    const path = "/articles/" + slug;
    const source = slug.startsWith("windows-") ? windows : links;
    assert.ok(source.includes('href="' + path + '"'), path);
    const page = pages.find((p) => p.path === path);
    assert.ok(page?.html?.includes("/images/ensiapu/" + image + ".svg"), path);
    assert.ok(!page?.html?.includes("/releases/download/"), path);
    if (slug.startsWith("windows-")) {
      const english = otherLanguage(page!, pages);
      assert.ok(english, path);
      const hub = pages.find((p) => p.path === "/en/guides/windows-11-first-aid");
      assert.ok(hub?.html?.includes('href="' + english.path + '"'), path);
      assert.ok(hub);
      assert.ok(english.html?.includes('href="' + hub.path + '"'), path);
      assert.ok(english.html?.includes("/images/ensiapu/en-" + english.path.split("/").pop() + ".svg"));
      assert.ok(!english.html?.includes("/releases/download/"), path);
    }
  }
});

test("practical AI has two complete bilingual paths, four workshops per lesson and separate assessments", () => {
  for (const [prefix, courseId] of [["A", "ai-basics"], ["B", "chatgpt-codex"]]) {
    const course = courses.find((entry) => entry.id === courseId)!;
    assert.equal(course.order.length, 6);
    assert.equal(course.englishReady, true);
    for (const lang of languages) {
      const path = pages.filter((page) => page.course === course && page.lang === lang);
      assert.equal(path.length, 7);
      assert.equal(search(searchIndex(pages, lang), course[lang][1])[0].path, path[0].path);
      for (const [i, lesson] of path.slice(1).entries()) {
        const html = lesson.html!;
        const workshopIds = [...html.matchAll(/<h3>([AB]\d\.\d) · /g)].map((match) => match[1]);
        assert.deepEqual(workshopIds, [1, 2, 3, 4].map((n) => prefix + (i + 1) + "." + n), lesson.path);
        for (const task of ["a", "b"]) assert.equal(html.split("<strong>" + task + ")</strong>").length, 5);
        assert.equal(new Set(lesson.check!.options.map((choice) => choice[1])).size, 3);
        assert.equal(html.includes("Pisteytys-" + prefix + ".csv"), i === 5);
        assert.equal(html.includes("muutos-" + prefix + ".md"), i === 5);
        assert.equal(html.includes("70/100") || html.includes("70 pistettä"), i === 5);
      }
    }
  }
});
