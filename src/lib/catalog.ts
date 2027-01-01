import { courses, coursePath, labels, languages, paths, type Lang } from "../config/site";
import type { SiteContentIndex } from "../types/content";
export type Course = (typeof courses)[number];
export type Page = {
  lang: Lang;
  path: string;
  key: string;
  type: keyof typeof paths.fi | "course" | "lesson" | "article" | "wiki-concept";
  title: string;
  description: string;
  html?: string;
  exercise?: string;
  solution?: string;
  sample?: string;
  check?: SiteContentIndex["lessons"][number]["check"];
  tags?: string[];
  minutes?: number;
  course?: Course;
  wiki?: SiteContentIndex["wiki"][number];
  headings?: SiteContentIndex["wiki"][number]["headings"];
};
export function lessonFiles(config: Course[] = courses) {
  return config.flatMap((course) =>
    languages
      .filter((lang) => lang === "fi" || course.englishReady)
      .flatMap((lang) => course.order.map((id) => ({ name: id + "." + lang + ".md", id, lang }))),
  );
}
export function catalog(index: SiteContentIndex, config: Course[] = courses) {
  const pages: Page[] = [];
  for (const lang of languages) {
    for (const type of Object.keys(paths[lang]) as (keyof typeof paths.fi)[]) {
      pages.push({
        lang,
        key: type,
        type,
        path: paths[lang][type],
        title:
          type === "home" ? (lang === "fi" ? "Opi tekemään itse" : "Learn by doing") : labels[lang][type],
        description:
          (type === "home" ? "" : labels[lang][type] + " · ") +
          (lang === "fi" ? "Maksuttomat kurssit ja käytännön ohjeet" : "Free courses and practical guides") +
          " · Windows, Git, GitHub, Cloudflare, Python, Docker, CI/CD.",
      });
    }
    for (const course of config) {
      if (lang === "en" && !course.englishReady) continue;
      const lessons = index.lessons.filter((l) => l.lang === lang && course.order.includes(l.id));
      if (!course.order.length) throw Error("Empty course: " + course.id);
      const path = coursePath(lang, course);
      const exercise = course.file ? index.exercises[course.file] : undefined;
      if (course.file && !exercise) throw Error("Missing exercise " + course.file);
      const solution = course.solution ? index.exercises[course.solution] : undefined;
      if (course.solution && (!exercise || !solution || solution === exercise))
        throw Error("Invalid solution " + course.id);
      pages.push({
        lang,
        path,
        course,
        exercise,
        key: course.id,
        type: "course",
        title: course[lang][1],
        description: course[lang][2],
        tags: [course.tech],
      });
      for (const id of course.order) {
        const matches = lessons.filter((l) => l.id === id);
        if (matches.length !== 1) throw Error("Missing or repeated lesson: " + lang + "/" + id);
        const lesson = matches[0];
        pages.push({
          lang,
          path: path + "/" + lesson.slug,
          course,
          exercise,
          solution: id === course.order.at(-1) ? solution : undefined,
          key: id,
          type: "lesson",
          title: lesson.title,
          description: lesson.goal,
          html: lesson.html,
          check: lesson.check,
          sample: lesson.sample,
          tags: [course.tech],
        });
      }
    }
    for (const a of index.articles.filter((a) => (a.lang ?? "fi") === lang)) {
      pages.push({
        lang,
        key: "guide/" + (a.original ?? a.slug),
        type: "article",
        path: a.routePath,
        title: a.title,
        description: a.excerpt,
        html: a.bodyHtml,
        tags: a.tags,
        minutes: a.readingTimeMinutes,
      });
    }
    for (const w of index.wiki.filter((w) => w.lang === lang)) {
      pages.push({
        lang,
        key: "wiki/" + w.slug,
        type: "wiki-concept",
        path: w.routePath,
        title: w.title,
        description: w.summary,
        html: w.bodyHtml,
        tags: [...w.topics, w.level, ...w.synonyms],
        minutes: w.readingTimeMinutes,
        wiki: w,
        headings: w.headings,
      });
    }
  }
  if (index.lessons.length !== pages.filter((p) => p.type === "lesson").length)
    throw Error("Unknown lesson or duplicate course assignment");
  const urls = new Set<string>(),
    ids = new Set<string>();
  for (const p of pages) {
    const id = p.lang + "/" + p.key;
    if (!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(p.path) || urls.has(p.path) || ids.has(id))
      throw Error("Invalid or duplicate page " + p.path);
    if (p.lang === "en" && !ids.has("fi/" + p.key)) throw Error("No Finnish source for " + id);
    urls.add(p.path);
    ids.add(id);
  }
  return pages;
}
export function otherLanguage(p: Page, pages: Page[]) {
  return pages.find((x) => x.key === p.key && x.lang !== p.lang);
}
export function pageAt(pages: Page[], pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return (
    pages.find((p) => p.path === path || p.path === path + "/") ??
    pages.find((p) => p.type === "error" && p.lang === (path.startsWith("/en/") ? "en" : "fi"))!
  );
}
