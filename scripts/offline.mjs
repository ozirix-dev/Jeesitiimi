import assert from "node:assert/strict";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, sep } from "node:path";

// Use the verified production output, including its exact lesson downloads.
const destination = process.argv[2];
assert.ok(destination?.endsWith(".html"), "Pass a new .html file outside dist");
assert.ok(
  !resolve(destination)
    .toLowerCase()
    .startsWith(resolve("dist").toLowerCase() + sep),
);
const read = (file) => readFileSync("dist/" + file, "utf8");
const files = readdirSync("dist", { recursive: true }).map((name) => name.replaceAll("\\", "/"));
const asset = (extension) => {
  const match = files.filter((name) => name.startsWith("assets/") && name.endsWith(extension));
  assert.equal(match.length, 1, "Expected a single production bundle for " + extension);
  return read(match[0]);
};
const pages = Object.create(null);
const images = Object.create(null);
const index = { fi: JSON.parse(read("search-fi.json")), en: JSON.parse(read("search-en.json")) };
// Embed only the reviewed course kits and Revo research downloads.
const downloadPath = /^\/assets\/(?:revo\/[a-z0-9._-]+\.(?:csv|ps1|txt)|ai\/(?:everyday|codex|baseline)-(?:fi|en)\.zip)$/i;
function inlineDownload(target) {
  assert.match(target, downloadPath, target);
  assert.ok(files.includes(target.slice(1)), target);
  return "data:application/octet-stream;base64," + readFileSync("dist" + target).toString("base64");
}
const imagePath = /^\/[a-z0-9._/-]+\.(svg|png|webp|jpe?g|gif|avif)$/i;
function inlineImage(path) {
  assert.match(path, imagePath, path);
  assert.ok(files.includes(path.slice(1)), path);
  const type = /\.svg$/i.test(path)
    ? "svg+xml"
    : /\.png$/i.test(path)
      ? "png"
      : /\.webp$/i.test(path)
        ? "webp"
        : /\.jpe?g$/i.test(path)
          ? "jpeg"
          : /\.gif$/i.test(path)
            ? "gif"
            : "avif";
  images[path] ??= "data:image/" + type + ";base64," + readFileSync("dist" + path).toString("base64");
  return images[path];
}
for (const name of files.filter((x) => x.endsWith(".html"))) {
  const route = "/" + name.replace(/(?:\bindex)?\.html$/, "");
  const html = read(name);
  const lang = html.match(/<html lang="(fi|en)"/)?.[1];
  const body = html.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/)?.[1];
  assert.ok(body && lang && !pages[route], name);
  pages[route] = {
    lang,
    body: body
      .replace(/<link rel="preload"[^>]*>/g, "")
      .replace(/<a\b[^>]*\bhref="(\/assets\/(?:ai|revo)\/[^"]+)"[^>]*>/g, (tag, target) => {
        if (!downloadPath.test(target)) return tag;
        const filename = target.split("/").at(-1);
        const link = tag.replace('href="' + target + '"', 'href="' + inlineDownload(target) + '"');
        return /\sdownload(?:=|\s|>)/.test(link)
          ? link
          : link.replace(/>$/, ' download="' + filename + '">');
      })
      .replace(/ href="(\/[^"]*)"/g, (whole, target) =>
        // Illustrations are linked as well as embedded. They must stay images
        // offline instead of becoming page lookups that can never resolve.
        imagePath.test(target) ? ' href="' + inlineImage(target) + '"' : ' href="?p=' + target + '"',
      )
      .replace(/ src="(\/[^"]*)"/g, (_, path) => {
        // Guides ship SVG, PNG and WebP illustrations. Every format the site
        // actually references must survive into the offline edition.
        inlineImage(path);
        return ' data-image="' + path + '"';
      }),
  };
}
for (const page of Object.values(pages)) {
  for (const [, target] of page.body.matchAll(/ href="\?p=([^"#?]+)/g)) assert.ok(pages[target], target);
}
for (const item of [...index.fi, ...index.en]) assert.ok(pages[item.path.split("#")[0]], item.path);
const data = (obj) => JSON.stringify(obj).replaceAll("<", "\\u003c");
const documentParts = [
  '<!doctype html><html lang="fi"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  "<title>Jeesitiimi · FI / EN</title>",
  '<link rel="icon" href="' + images["/favicon.svg"] + '">',
  "<style>",
  asset(".css"),
  "</style></head><body>",
  "<noscript>Avaa tämä tiedosto JavaScript käytössä. Enable JavaScript to read this offline edition.</noscript>",
  '<div id="root"></div>',
  '<script id="offline-index" type="application/json">',
  data(index),
  "</script>",
  '<script id="offline-pages" type="application/json">',
  data({ pages, images }),
  "</script>",
  '<script type="module">',
  `
    const source = document.getElementById("offline-pages");
    const {pages, images} = JSON.parse(source.textContent);
    source.remove();
    const path = new URLSearchParams(location.search).get("p") || "/";
    const entry = Object.hasOwn(pages,path) ? pages[path] : pages[path.startsWith("/en/") ? "/en/404" : "/404"];
    document.documentElement.lang = entry.lang;
    const root = document.getElementById("root");
    root.innerHTML = entry.body;
    document.title = root.querySelector("h1").textContent + " | Jeesitiimi";
    root.querySelectorAll("img[data-image]").forEach(img => { img.src = images[img.dataset.image] });
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  `,
  '</script><script type="module">',
  asset(".js").replace(/<\/script/gi, "<\\/script"),
  "</script></body></html>",
];
writeFileSync(destination, documentParts.join("\n"), { flag: "wx" });
console.log(Object.keys(pages).length, "offline pages,", Object.keys(images).length, "images", destination);
