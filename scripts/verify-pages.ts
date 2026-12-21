import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { siteContent } from "../src/generated/content.generated";
import { catalog, otherLanguage } from "../src/lib/catalog";
import { canonical } from "../src/config/seo";

const pages = catalog(siteContent);
const routes = new Set(pages.map((p) => p.path));
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
let links = 0;
for (const p of pages) {
  const html = readFileSync("dist" + p.path + (p.path.endsWith("/") ? "index.html" : ".html"), "utf8");
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, p.path);
  assert.ok(html.includes('<html lang="' + p.lang + '">'), p.path);
  assert.ok(html.includes("<main") && html.includes("</main>"), p.path);
  if (p.html) assert.ok(html.includes(p.html), p.path);
  const indexable = p.type !== "error" && p.type !== "search";
  assert.equal(sitemap.includes("<loc>" + canonical(p.path) + "</loc>"), indexable, p.path);
  if (indexable) assert.ok(html.includes('rel="canonical" href="' + canonical(p.path) + '"'), p.path);
  const pair = otherLanguage(p, pages);
  if (pair && p.type !== "error")
    assert.match(
      html.toLowerCase(),
      new RegExp('hreflang="' + pair.lang + '" href="' + canonical(pair.path).toLowerCase() + '"'),
    );
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const url = m[1].split(/[?#]/)[0];
    assert.ok(routes.has(url) || existsSync("dist" + url), p.path + " -> " + url);
    links++;
  }
  assert.doesNotMatch(
    html,
    /googletagmanager|cloudflareinsights|varaa aika|etäapu on mahdollinen|maksullinen työ/i,
  );
}
console.log(pages.length + " pages, " + links + " internal references checked.");
