import { terms as glossary, termId } from "../content/glossary-data";
import type { Page } from "./catalog";
import type { Lang } from "../config/site";
export function norm(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
export function searchIndex(pages: Page[], lang: Lang) {
  const entries = pages
    .filter((p) => p.lang === lang && ["article", "lesson", "course", "wiki-concept"].includes(p.type))
    .map((p) => ({
      title: p.title,
      path: p.path,
      description: p.description,
      type: p.type,
      terms: norm([p.description, ...(p.tags ?? [])].join(" ")),
      body: norm(p.html?.replace(/<[^>]*>/g, " ") ?? ""),
    }));
  const root = pages.find((p) => p.lang === lang && p.type === "glossary");
  if (root)
    for (const [en, fi, a, b] of glossary) {
      const description = lang === "fi" ? a : b;
      entries.push({
        title: lang === "fi" ? fi + " · " + en : en + " · " + fi,
        description,
        type: "glossary",
        path: root.path + "#" + termId(en),
        terms: norm(en + " " + fi),
        body: norm(description),
      });
    }
  return entries;
}
export type Entry = ReturnType<typeof searchIndex>[number];
// Accept one missing, extra, substituted or transposed letter in a longer title word.
function closeWord(a: string, b: string) {
  if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length)
    return a.slice(i + Number(a.length > b.length)) === b.slice(i + Number(b.length > a.length));
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}
export function search(index: Entry[], query: string) {
  const phrase = norm(query).slice(0, 120);
  const words = [
    ...new Set(
      phrase
        .split(" ")
        .filter((t) => t.length > 1 && !["ei", "ja", "on", "the", "to", "is", "my", "do"].includes(t)),
    ),
  ];
  if (!words.length) return [];
  return index
    .map((item) => {
      const title = norm(item.title);
      const fields = [title, item.terms, item.body].map((s) => s.split(" "));
      const scores = words.map((word) => {
        for (const [i, tokens] of fields.entries()) {
          if (tokens.includes(word)) return [40, 12, 3][i];
          if (word.length >= 3 && tokens.some((t) => t.startsWith(word))) return [21, 7, 1][i];
        }
        return fields[0].some(
          (t) =>
            closeWord(word, t) ||
            (t.length > word.length + 1 && closeWord(word, t.slice(0, word.length + 1))),
        )
          ? 4
          : fields[1].some((t) => closeWord(word, t))
            ? 2
            : 0;
      });
      const hits = scores.filter(Boolean).length;
      const exactTerm =
        item.type === "glossary" && item.title.split(" · ").some((term) => norm(term) === phrase);
      const score =
        hits < words.length
          ? 0
          : scores.reduce((a, b) => a + b, 0) + (exactTerm ? 150 : title.includes(phrase) ? 100 : 0);
      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);
}
