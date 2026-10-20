import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { canonicalUrlForPath, defaultImageUrl, resolveSeoData, staticRouteSeo } from "../src/config/seo";
import { siteConfig } from "../src/config/site";
import { siteContent } from "../src/generated/content.generated";

type PrerenderRoute = {
  path: string;
};

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const indexFile = path.join(distDir, "index.html");

const managedNameMeta = new Set(["description", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]);
const managedPropertyMeta = new Set([
  "og:locale",
  "og:site_name",
  "og:type",
  "og:title",
  "og:description",
  "og:url",
  "og:image",
]);

function htmlEscape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function routeOutputFiles(routePath: string): string[] {
  if (routePath === "/") {
    return [indexFile];
  }

  const cleanRoute = routePath.replace(/^\//, "").replace(/\/$/, "");

  return [path.join(distDir, cleanRoute, "index.html"), path.join(distDir, `${cleanRoute}.html`)];
}

function stripManagedHeadTags(html: string): string {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']alternate["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']([^"']+)["'][^>]*>\s*/gi, (match, name: string) =>
      managedNameMeta.has(name) ? "" : match,
    )
    .replace(/<meta\s+property=["']([^"']+)["'][^>]*>\s*/gi, (match, property: string) =>
      managedPropertyMeta.has(property) ? "" : match,
    );
}

function buildManagedHead(routePath: string): string {
  const seo = resolveSeoData(routePath, siteContent.articles);
  const canonicalUrl = canonicalUrlForPath(seo.path);
  const imageUrl = defaultImageUrl();

  return [
    `    <title>${htmlEscape(seo.title)}</title>`,
    `    <meta name="description" content="${htmlEscape(seo.description)}" />`,
    `    <link rel="canonical" href="${htmlEscape(canonicalUrl)}" />`,
    '    <meta name="twitter:card" content="summary_large_image" />',
    `    <meta name="twitter:title" content="${htmlEscape(seo.title)}" />`,
    `    <meta name="twitter:description" content="${htmlEscape(seo.description)}" />`,
    `    <meta name="twitter:image" content="${htmlEscape(imageUrl)}" />`,
    `    <meta property="og:locale" content="${htmlEscape(siteConfig.locale)}" />`,
    `    <meta property="og:site_name" content="${htmlEscape(siteConfig.name)}" />`,
    `    <meta property="og:type" content="${htmlEscape(seo.type ?? "website")}" />`,
    `    <meta property="og:title" content="${htmlEscape(seo.title)}" />`,
    `    <meta property="og:description" content="${htmlEscape(seo.description)}" />`,
    `    <meta property="og:url" content="${htmlEscape(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${htmlEscape(imageUrl)}" />`,
  ].join("\n");
}

function injectManagedHead(html: string, routePath: string): string {
  const cleanHtml = stripManagedHeadTags(html);
  const managedHead = buildManagedHead(routePath);
  const language = "fi";
  const localizedHtml = cleanHtml.replace(/<html([^>]*)\slang=["'][^"']+["']([^>]*)>/i, `<html$1 lang="${language}"$2>`);
  return localizedHtml.replace("</head>", `${managedHead}\n  </head>`);
}

function buildRoutes(): PrerenderRoute[] {
  return [
    ...Object.keys(staticRouteSeo).map((routePath) => ({ path: routePath })),
    ...siteContent.articles.map((article) => ({ path: article.routePath })),
  ];
}

async function main(): Promise<void> {
  const baseHtml = await readFile(indexFile, "utf8");
  const routes = buildRoutes();

  await Promise.all(
    routes.map(async (route) => {
      const outputHtml = injectManagedHead(baseHtml, route.path);

      await Promise.all(
        routeOutputFiles(route.path).map(async (outputFile) => {
          await mkdir(path.dirname(outputFile), { recursive: true });
          await writeFile(outputFile, outputHtml, "utf8");
        }),
      );
    }),
  );

  console.log(`Prerendered ${routes.length} routes with static metadata.`);
}

void main();
