import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { siteContent } from "../src/generated/content.generated";
import { catalog, otherLanguage } from "../src/lib/catalog";
import { canonical } from "../src/config/seo";

const pages = catalog(siteContent);
const htmlByPath = new Map(
  pages.map((p) => [
    p.path,
    readFileSync("dist" + p.path + (p.path.endsWith("/") ? "index.html" : ".html"), "utf8"),
  ]),
);
function verifyURL(source: string, url: string) {
  const [route, anchor] = url.split("#");
  const target = route.split("?")[0] || source;
  const html = htmlByPath.get(target);
  const context = source + " -> " + url;
  if (!html) {
    assert.ok(
      !anchor && /^\/(?:assets\/|images\/|[\w-]+\.svg$)/.test(target) && existsSync("dist" + target),
      context,
    );
  } else if (anchor) assert.ok(html.includes('id="' + anchor + '"'), context);
}
for (const lang of ["fi", "en"]) {
  const index = JSON.parse(readFileSync("dist/search-" + lang + ".json", "utf8"));
  for (const entry of index) {
    verifyURL("search-" + lang, entry.path);
    assert.ok(
      pages.some((p) => p.lang === lang && p.path === entry.path.split("#")[0]),
      entry.path,
    );
  }
}
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
let links = 0;
for (const p of pages) {
  const html = htmlByPath.get(p.path)!;
  if (p.type === "courses") {
    const expected = pages.filter((x) => x.lang === p.lang && x.type === "course").map((x) => x.path);
    const cards = [...html.matchAll(/<a class="course [^"]+" href="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(cards, expected, p.path);
  }
  const sourceFiles = [
    [p.course?.file, p.exercise],
    [p.solution && p.course?.solution, p.solution],
  ] as const;
  for (const [file, data] of sourceFiles) {
    if (!file) continue;
    assert.match(file, /^[a-z][a-z0-9-]*\.[a-z0-9]+(?:\.[a-z0-9]+)*$/);
    const parts = p.course?.runtime ? [file, p.course.runtime] : [file];
    const original = parts
      .map((name) => readFileSync("content/exercises/" + name + ".txt", "utf8").replaceAll("\r\n", "\n"))
      .join("\n\n");
    assert.ok(original.trim() && data === original, p.path);
    const link = [...html.matchAll(/<a [^>]+>/g)].find(([tag]) => tag.includes('download="' + file + '"'));
    const encoded = link?.[0].match(/href="data:text\/plain;charset=utf-8,([^"]*)"/)?.[1];
    assert.ok(encoded, p.path);
    assert.equal(decodeURIComponent(encoded.replaceAll("&#x27;", "'")), original, p.path);
  }
  if (p.type === "lesson") {
    assert.equal(html.match(/name="practice"/g)?.length, 3, p.path);
    assert.equal(html.match(/data-correct="true"/g)?.length, 1, p.path);
    assert.ok(html.includes("<dt>"), p.path);
    if (p.sample) assert.ok(html.includes(encodeURIComponent(p.sample)), p.path);
  }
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
  for (const m of html.matchAll(/(?:href|src)="([\/#][^"]*)"/g)) {
    verifyURL(p.path, m[1]);
    links++;
  }
  assert.doesNotMatch(
    html,
    /googletagmanager|cloudflareinsights|varaa aika|etäapu on mahdollinen|maksullinen työ/i,
  );
}
console.log(pages.length + " pages, " + links + " internal references checked.");
