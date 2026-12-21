import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { App, pages } from "../src/app/router";
import { SeoMeta } from "../src/app/SeoMeta";
import { languages } from "../src/config/site";
import { searchIndex } from "../src/lib/search";

async function build() {
  const frame = await readFile("dist/index.html", "utf8");
  for (const page of pages) {
    const props = { page, pages };
    const head = renderToStaticMarkup(createElement(SeoMeta, props));
    const body = renderToStaticMarkup(createElement(App, { page }));
    const html = frame
      .replace('lang="fi"', 'lang="' + page.lang + '"')
      .replace("</head>", () => head + "</head>")
      .replace('<div id="root"></div>', () => '<div id="root">' + body + "</div>");
    const file = path.join("dist", page.path.endsWith("/") ? page.path + "index.html" : page.path + ".html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  for (const lang of languages)
    await writeFile("dist/search-" + lang + ".json", JSON.stringify(searchIndex(pages, lang)));
  console.log("Generated", pages.length, "HTML pages");
}
void build();
