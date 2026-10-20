import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { articleFrontmatterSchema, recipeFrontmatterSchema } from "../src/content/schema";
import { siteConfig } from "../src/config/site";
import type { ArticleEntry, RecipeEntry, RecipeLocale, SiteContentIndex } from "../src/types/content";

const rootDir = process.cwd();
const contentDir = path.join(rootDir, "content", "articles");
const publicDir = path.join(rootDir, "public");
const generatedDir = path.join(rootDir, "src", "generated");
const generatedFile = path.join(generatedDir, "content.generated.ts");
const recipeLock = JSON.parse(await readFile(path.join(rootDir, "content", "recipes-source.json"), "utf8")) as {
  repository: string; commit: string; snapshotDirectory: string;
};
const localeBase: Record<RecipeLocale, string> = { fi: "/reseptit", en: "/en/recipes", sv: "/sv/recept", th: "/th/recipes" };

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function routeForArticle(slug: string): string { return `/articles/${slug}`; }
function routeForRecipe(locale: RecipeLocale, slug: string): string { return `${localeBase[locale]}/${slug}/`; }

function buildStaticRoutes() {
  return ["/", "/articles", "/miten-apu-etenee", "/search", "/about", "/contact", "/tietosuoja"];
}

function xmlEscape(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

async function readArticleFiles(): Promise<string[]> {
  return (await readdir(contentDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.join(contentDir, entry.name));
}

async function createBody(markdown: string) {
  const bodyHtml = await marked.parse(markdown);
  const bodyText = stripHtml(bodyHtml);
  const wordCount = countWords(bodyText);
  return { bodyHtml, bodyText, wordCount, readingTimeMinutes: Math.max(1, Math.round(wordCount / 220)) };
}

async function buildArticles(): Promise<ArticleEntry[]> {
  const files = await readArticleFiles();
  const entries: Array<ArticleEntry | null> = await Promise.all(files.map(async (filePath) => {
    const parsed = matter(await readFile(filePath, "utf8"));
    const frontmatter = articleFrontmatterSchema.parse(parsed.data);
    if (frontmatter.status === "draft") return null;
    const slug = frontmatter.slug ?? path.basename(filePath, ".md");
    const { bodyHtml, bodyText, wordCount, readingTimeMinutes } = await createBody(parsed.content);
    const article: ArticleEntry = {
      kind: "article", slug, title: frontmatter.title, seoTitle: frontmatter.seoTitle ?? frontmatter.title,
      excerpt: frontmatter.excerpt, publishedAt: frontmatter.publishedAt, updatedAt: frontmatter.updatedAt ?? null,
      routePath: routeForArticle(slug), status: frontmatter.status, tags: frontmatter.tags, bodyHtml, bodyText,
      wordCount, readingTimeMinutes, author: frontmatter.author, featured: frontmatter.featured,
    };
    return article;
  }));
  return entries.filter((entry): entry is ArticleEntry => entry !== null)
    .sort((left, right) => Date.parse(right.publishedAt) - Date.parse(left.publishedAt));
}

async function ensureRecipeSnapshot(): Promise<string> {
  const localOverride = process.env.RECIPE_SOURCE_DIR;
  if (localOverride) return path.resolve(localOverride);
  const snapshotDir = path.resolve(rootDir, recipeLock.snapshotDirectory, recipeLock.commit);
  try { await readFile(path.join(snapshotDir, ".snapshot-ready"), "utf8"); return snapshotDir; }
  catch { /* The immutable snapshot has not been downloaded yet. */ }

  const treeUrl = `https://api.github.com/repos/${recipeLock.repository}/git/trees/${recipeLock.commit}?recursive=1`;
  const treeResponse = await fetch(treeUrl, { headers: { Accept: "application/vnd.github+json", "User-Agent": "Jeesitiimi-content-build" } });
  if (!treeResponse.ok) throw new Error(`Could not fetch pinned recipe tree (${treeResponse.status}): ${treeUrl}`);
  const tree = await treeResponse.json() as { tree?: Array<{ path: string; type: string }> };
  const markdownFiles = (tree.tree ?? []).filter((entry) => entry.type === "blob" && entry.path.endsWith(".md") &&
    (/^reseptit\/(alkuruoat|paaruoat|jalkiruoat)\//.test(entry.path) || /^kaannokset\/(en|sv|th)\//.test(entry.path)));
  if (markdownFiles.length === 0) throw new Error(`Pinned recipe snapshot ${recipeLock.commit} contains no recipe Markdown files.`);
  for (const file of markdownFiles) {
    const outputPath = path.resolve(snapshotDir, file.path);
    if (!outputPath.startsWith(`${snapshotDir}${path.sep}`)) throw new Error(`Unsafe recipe path in source tree: ${file.path}`);
    await mkdir(path.dirname(outputPath), { recursive: true });
    const response = await fetch(`https://raw.githubusercontent.com/${recipeLock.repository}/${recipeLock.commit}/${file.path}`,
      { headers: { "User-Agent": "Jeesitiimi-content-build" } });
    if (!response.ok) throw new Error(`Could not fetch recipe source ${file.path} (${response.status}).`);
    await writeFile(outputPath, await response.text(), "utf8");
  }
  await writeFile(path.join(snapshotDir, ".snapshot-ready"), `${recipeLock.commit}\n`, "utf8");
  return snapshotDir;
}

async function markdownFilesRecursively(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const files = await Promise.all(entries.map((entry) => {
    const target = path.join(dir, entry.name);
    return entry.isDirectory() ? markdownFilesRecursively(target) : entry.isFile() && entry.name.endsWith(".md") ? Promise.resolve([target]) : Promise.resolve([]);
  }));
  return files.flat();
}

function section(markdown: string, titles: string[]): string {
  const heading = new RegExp(`^##\\s+(?:${titles.join("|")})\\s*$`, "im");
  const match = heading.exec(markdown);
  if (!match || match.index === undefined) return "";
  const start = match.index + match[0].length;
  const next = markdown.slice(start).search(/^##\s+/m);
  return markdown.slice(start, next < 0 ? undefined : start + next).trim();
}

function descriptionFromBody(markdown: string, description: string): string {
  const lead = markdown.replace(/^\s*#\s+.*$/m, "").split(/\n\s*\n/).find((part) => part.trim() && !part.trim().startsWith("##"));
  if (lead) return stripHtml(lead);
  if (description) return stripHtml(description);
  const firstParagraph = markdown.replace(/^\s*#\s+.*$/m, "").split(/\n\s*\n/).find((part) => part.trim() && !part.trim().startsWith("##"));
  return firstParagraph ? stripHtml(firstParagraph) : "";
}

async function buildRecipes(): Promise<RecipeEntry[]> {
  const snapshot = await ensureRecipeSnapshot();
  const candidates = (await Promise.all(["reseptit", "kaannokset"].map((folder) => markdownFilesRecursively(path.join(snapshot, folder))))).flat();
  const recipes: RecipeEntry[] = [];
  for (const filePath of candidates) {
    const parsed = matter(await readFile(filePath, "utf8"));
    if (parsed.data.status !== "published") continue;
    const data = recipeFrontmatterSchema.parse(parsed.data);
    const instructions = section(parsed.content, ["Valmistus", "Preparation", "Instructions", "Tillagning", "การทำ"]);
    const descriptionSection = section(parsed.content, ["Kuvaus", "Description", "Beskrivning", "คำอธิบาย"]);
    const notes = section(parsed.content, ["Muistiinpanot", "Notes", "Anteckningar", "หมายเหตุ"]);
    const description = descriptionFromBody(parsed.content, descriptionSection);
    const instructionsHtml = await marked.parse(instructions);
    const numberedSteps = [...instructions.matchAll(/^\s*\d+[.)]\s+(.+)$/gm)].map((match) => match[1].trim());
    const instructionsText = numberedSteps.length ? numberedSteps : instructions.split(/\n\s*\n/).map((line) => line.trim()).filter(Boolean);
    if (!instructions || instructionsText.length === 0) throw new Error(`Published recipe has no instructions: ${filePath}`);
    recipes.push({
      kind: "recipe", recipeId: data.recipe_id, slug: data.url_slug, locale: data.language,
      title: data.title, category: data.category, routePath: routeForRecipe(data.language, data.url_slug), description,
      ingredients: data.ingredients, instructionsHtml, instructionsText, notesHtml: await marked.parse(notes), servings: data.servings,
      timeTotalMin: data.time_total_min ?? null, difficulty: data.difficulty ?? null, tags: data.tags,
      nutrition: { carbsNetG: data.carbs_net_per_serving_g ?? null, carbsTotalG: data.carbs_total_per_serving_g ?? null,
        proteinG: data.protein_per_serving_g ?? null, fatG: data.fat_per_serving_g ?? null },
    });
  }
  const keys = new Set<string>();
  const slugs = new Set<string>();
  for (const recipe of recipes) {
    const key = `${recipe.recipeId}:${recipe.locale}`;
    const routeKey = `${recipe.locale}:${recipe.slug}`;
    if (keys.has(key)) throw new Error(`Duplicate published recipe translation: ${key}`);
    if (slugs.has(routeKey)) throw new Error(`Duplicate published recipe URL: ${routeKey}`);
    keys.add(key);
    slugs.add(routeKey);
  }
  return recipes.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
}

function toTsModule(index: SiteContentIndex): string {
  return `/* This file is generated by scripts/build-content.ts. Do not edit manually. */\nimport type { SiteContentIndex } from "../types/content";\n\nexport const siteContent: SiteContentIndex = ${JSON.stringify(index, null, 2)};\n`;
}

function buildSitemap(index: SiteContentIndex): string {
  const routes = [...buildStaticRoutes(), ...index.articles.map((item) => item.routePath),
    ...index.recipes.flatMap((recipe) => [recipe.routePath, `${localeBase[recipe.locale]}/`])];
  const urls = [...new Set(routes)].map((route) => {
    const cleanRoute = route === "/" ? "" : route;
    return `  <url><loc>${xmlEscape(`${siteConfig.url}${cleanRoute}`)}</loc></url>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function buildRobots(): string { return `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.url}/sitemap.xml\n`; }

async function writeIfChanged(filePath: string, nextContent: string): Promise<void> {
  try { if ((await readFile(filePath, "utf8")) === nextContent) return; }
  catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error; }
  await writeFile(filePath, nextContent, "utf8");
}

async function main(): Promise<void> {
  const articles = await buildArticles();
  const recipes = await buildRecipes();
  const index: SiteContentIndex = { articles, recipes };
  await mkdir(generatedDir, { recursive: true });
  await mkdir(publicDir, { recursive: true });
  await writeIfChanged(generatedFile, toTsModule(index));
  await writeIfChanged(path.join(publicDir, "sitemap.xml"), buildSitemap(index));
  await writeIfChanged(path.join(publicDir, "robots.txt"), buildRobots());
  console.log(`Built ${articles.length} articles and ${recipes.length} published recipe translations from ${recipeLock.commit}.`);
}

void main();
