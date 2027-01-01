import { catalog, lessonFiles } from "../src/lib/catalog";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { articleFrontmatterSchema, lessonSchema } from "../src/content/schema";
import { wikiFrontmatterSchema, type WikiEntry, type WikiHeading } from "../src/content/wiki-schema";
import { headingId } from "../src/config/wiki";
import { siteConfig, courses } from "../src/config/site";
import type { ArticleEntry, SiteContentIndex } from "../src/types/content";

const rootDir = process.cwd();
const contentDir = path.join(rootDir, "content", "articles");
const wikiDir = path.join(rootDir, "content", "wiki");
const publicDir = path.join(rootDir, "public");
const generatedDir = path.join(rootDir, "src", "generated");
const generatedFile = path.join(generatedDir, "content.generated.ts");

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function routeForArticle(slug: string): string {
  return `/articles/${slug}`;
}

function xmlEscape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

async function readArticleFiles(): Promise<string[]> {
  return (await readdir(contentDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.join(contentDir, entry.name));
}

async function renderMarkdown(markdown: string) {
  // Keyboard users must be able to scroll long examples even with scripts disabled.
  return (
    (await marked.parse(markdown))
      .replaceAll("<pre>", '<pre tabindex="0">')
      // A wide table must scroll on its own instead of breaking the page. Wrapping
      // it keeps the table a real table, so thead and tbody share column widths.
      .replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>')
      .replace(/<\/table>/g, "</table></div>")
      // A GFM task list renders a disabled checkbox with no accessible name. The
      // checkbox only repeats the list text, so it is hidden from assistive
      // technology instead of being announced as an unnamed form control.
      .replace(/<input([^>]*\btype="checkbox"[^>]*)>/g, (tag, attributes) =>
        /\baria-hidden=/.test(attributes) ? tag : '<input' + attributes + ' aria-hidden="true">',
      )
  );
}
async function createBody(markdown: string) {
  const bodyHtml = await renderMarkdown(markdown);
  const bodyText = stripHtml(bodyHtml);
  const wordCount = countWords(bodyText);
  return { bodyHtml, bodyText, wordCount, readingTimeMinutes: Math.max(1, Math.round(wordCount / 220)) };
}

/**
 * Reference reading speed for technical reference material. Guides are read with
 * code samples, tables and cross-checking, which is slower than prose. The value
 * is deliberately lower than the prose rate so a 250-word concept article does
 * not claim to be a one-minute read.
 */
const WIKI_WORDS_PER_MINUTE = 150;

async function createWikiBody(markdown: string) {
  const body = await createBody(markdown);
  return { ...body, readingTimeMinutes: Math.max(1, Math.round(body.wordCount / WIKI_WORDS_PER_MINUTE)) };
}

async function buildArticles(): Promise<ArticleEntry[]> {  const files = await readArticleFiles();
  const entries: Array<ArticleEntry | null> = await Promise.all(
    files.map(async (filePath) => {
      const parsed = matter(await readFile(filePath, "utf8"));
      const frontmatter = articleFrontmatterSchema.parse(parsed.data);
      if (frontmatter.status === "draft") return null;
      const slug = frontmatter.slug ?? path.basename(filePath, ".md");
      const { bodyHtml, bodyText, wordCount, readingTimeMinutes } = await createBody(parsed.content);
      const article: ArticleEntry = {
        kind: "article",
        ...(frontmatter.original ? { lang: "en" as const, original: frontmatter.original } : {}),
        slug,
        title: frontmatter.title,
        seoTitle: frontmatter.seoTitle ?? frontmatter.title,
        excerpt: frontmatter.excerpt,
        publishedAt: frontmatter.publishedAt,
        updatedAt: frontmatter.updatedAt ?? null,
        routePath: frontmatter.original ? "/en/guides/" + slug : routeForArticle(slug),
        status: frontmatter.status,
        tags: frontmatter.tags,
        bodyHtml,
        bodyText,
        wordCount,
        readingTimeMinutes,
        author: frontmatter.author,
        featured: frontmatter.featured,
      };
      return article;
    }),
  );
  return entries
    .filter((entry): entry is ArticleEntry => entry !== null)
    .sort((left, right) => Date.parse(right.publishedAt) - Date.parse(left.publishedAt));
}

/** Extract h2/h3 headings so the article can render a table of contents. */
function extractHeadings(html: string): WikiHeading[] {
  const headings: WikiHeading[] = [];
  for (const match of html.matchAll(/<h([23])>([\s\S]*?)<\/h\1>/g)) {
    const text = stripHtml(match[2]);
    if (!text) continue;
    headings.push({ id: headingId(text), text, depth: Number(match[1]) as 2 | 3 });
  }
  return headings;
}

/**
 * Add stable ids to h2/h3 so deep links such as `/wiki/dns#ttl` keep working
 * without JavaScript. The id derives from the heading text, which keeps the
 * anchor readable and lets a later translation keep its own anchor.
 */
function anchorHeadings(html: string, headings: WikiHeading[]): string {
  let index = 0;
  return html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (whole) => {
    const heading = headings[index++];
    return heading ? whole.replace(/^<h([23])>/, `<h$1 id="${heading.id}">`) : whole;
  });
}

async function buildWiki(): Promise<WikiEntry[]> {
  let files: string[];
  try {
    files = (await readdir(wikiDir, { withFileTypes: true }))
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => path.join(wikiDir, entry.name));
  } catch (error) {
    // A repository without wiki sources must still build; the section is simply absent.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  const entries: Array<WikiEntry | null> = await Promise.all(
    files.map(async (filePath) => {
      const parsed = matter(await readFile(filePath, "utf8"));
      const frontmatter = wikiFrontmatterSchema.parse(parsed.data);
      const expected = path.basename(filePath, ".md");
      if (expected !== `${frontmatter.id}.${frontmatter.lang}`)
        throw Error(`Wiki filename must be <id>.<lang>.md: ${path.basename(filePath)}`);
      if (frontmatter.status === "draft") return null;
      const { bodyHtml, bodyText, wordCount, readingTimeMinutes } = await createWikiBody(parsed.content);
      const headings = extractHeadings(bodyHtml);
      const anchor = frontmatter.lang === "fi" ? "/wiki/" : "/en/wiki/";
      return {
        kind: "wiki",
        ...frontmatter,
        status: "published" as const,
        slug: frontmatter.id,
        pairId: frontmatter.id,
        routePath: anchor + frontmatter.id,
        bodyHtml: anchorHeadings(bodyHtml, headings),
        bodyText,
        wordCount,
        readingTimeMinutes,
        headings,
        initial: frontmatter.title.charAt(0).toUpperCase(),
      };
    }),
  );
  const published = entries.filter((entry): entry is WikiEntry => entry !== null);
  const seen = new Set<string>();
  for (const entry of published) {
    const key = entry.lang + "/" + entry.slug;
    if (seen.has(key)) throw Error("Duplicate wiki concept " + key);
    seen.add(key);
  }
  for (const entry of published)
    for (const related of entry.related)
      if (!published.some((other) => other.lang === entry.lang && other.slug === related))
        throw Error(`Unknown related concept ${related} in ${entry.lang}/${entry.slug}`);
  return published.sort((left, right) => left.slug.localeCompare(right.slug, left.lang));
}

function toTsModule(index: SiteContentIndex): string {
  return `/* This file is generated by scripts/build-content.ts. Do not edit manually. */\nimport type { SiteContentIndex } from "../types/content";\n\nexport const siteContent: SiteContentIndex = ${JSON.stringify(index, null, 2)};\n`;
}

function buildSitemap(index: SiteContentIndex): string {
  const routes = catalog(index)
    .filter((p) => p.type !== "search" && p.type !== "error")
    .map((p) => p.path);
  const urls = [...new Set(routes)]
    .map((route) => {
      const cleanRoute = route === "/" ? "" : route;
      return `  <url><loc>${xmlEscape(`${siteConfig.url}${cleanRoute}`)}</loc></url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function buildRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.url}/sitemap.xml\n`;
}

async function writeIfChanged(filePath: string, nextContent: string): Promise<void> {
  try {
    // Vite copies generated public files verbatim, including checkout-specific line endings.
    if ((await readFile(filePath, "utf8")) === nextContent) return;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  await writeFile(filePath, nextContent, "utf8");
}

async function main(): Promise<void> {
  const articles = await buildArticles();
  const wiki = await buildWiki();
  const lessons: SiteContentIndex["lessons"] = [];
  const lessonDir = path.join(rootDir, "content", "lessons");
  for (const { name, id, lang } of lessonFiles()) {
    const { data, content } = matter(await readFile(path.join(lessonDir, name), "utf8"));
    const fields = lessonSchema.parse(data);
    if (fields.id !== id || fields.lang !== lang || !content.trim()) throw Error("Invalid lesson " + name);
    const sample =
      id === "prepare" ? content.replaceAll("\r\n", "\n").match(/^```html\n([\s\S]+?)^```/m)?.[1] : undefined;
    if (id === "prepare" && !sample?.startsWith("<!doctype html>"))
      throw Error("Missing starter HTML in " + name);
    lessons.push({ ...fields, sample, html: await renderMarkdown(content) });
  }
  const exercises: Record<string, string> = {};
  const readPart = async (name: string) => {
    if (!/^[a-z][a-z0-9-]*\.[a-z0-9]+(?:\.[a-z0-9]+)*$/.test(name))
      throw Error("Invalid exercise name " + name);
    const text = (
      await readFile(path.join(rootDir, "content", "exercises", name + ".txt"), "utf8")
    ).replaceAll("\r\n", "\n");
    if (!text.trim()) throw Error("Empty exercise " + name);
    return text;
  };
  for (const course of courses) {
    const suffix = course.runtime ? "\n\n" + (await readPart(course.runtime)) : "";
    for (const file of [course.file, course.solution]) {
      if (!file) continue;
      exercises[file] = (await readPart(file)) + suffix;
    }
  }
  const index: SiteContentIndex = { articles, lessons, recipes: [], exercises, wiki };
  catalog(index);
  await mkdir(generatedDir, { recursive: true });
  await mkdir(publicDir, { recursive: true });
  await writeIfChanged(generatedFile, toTsModule(index));
  await writeIfChanged(path.join(publicDir, "sitemap.xml"), buildSitemap(index));
  await writeIfChanged(path.join(publicDir, "robots.txt"), buildRobots());
  console.log(
    `Built ${articles.length} guides, ${lessons.length} lessons and ${wiki.length} wiki concepts.`,
  );
}

void main();
