import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

const executablePath = "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe";
assert.ok(existsSync(executablePath), "Brave for Windows is required");
assert.ok(existsSync("dist/kurssit.html"), "Build the site first");
const axe = fileURLToPath(import.meta.resolve("axe-core/axe.min.js"));
const routes = readdirSync("dist", { recursive: true })
  .map((s) => s.replaceAll("\\", "/"))
  .filter((s) => s.endsWith(".html"))
  .map((s) => "/" + s.replace(/(?:\bindex)?\.html$/, ""));
const server = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
const base = "http://127.0.0.1:" + server.httpServer.address().port;
const errors = [];
let browser;

async function visit(page, path) {
  const response = await page.goto(base + path);
  assert.ok(response.ok(), path);
  assert.equal(await page.locator("h1").count(), 1, path);
  assert.equal(await page.locator("html").getAttribute("lang"), path.startsWith("/en/") ? "en" : "fi", path);
}
async function inspect(page, path) {
  await page.addScriptTag({ path: axe });
  const failures = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    });
    return result.violations.map((v) => [v.id, v.nodes[0].target]);
  });
  assert.deepEqual(failures, [], path);
}
async function fits(page, path) {
  assert.ok(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll(".course")].every((el) => el.scrollWidth <= el.clientWidth),
    ),
    path,
  );
}
async function checkPages(context) {
  const page = await context.newPage();
  const plain = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 820 } });
  let lessons = 0;
  for (const path of routes) {
    await visit(page, path);
    if (await page.locator("[data-lesson]").count()) {
      lessons++;
      await page.locator(".concepts summary").click();
      await page.locator(".practice summary").first().click();
      await visit(plain, path);
      for (const choice of await plain.locator(".practice summary").all()) {
        await choice.click();
        assert.equal(await plain.locator(".practice details[open] p:visible").count(), 1, path);
        await fits(plain, path);
      }
      const download = plain.locator(".download");
      if (await download.count()) {
        const content = decodeURIComponent((await download.getAttribute("href")).split(",")[1]);
        assert.equal(content, await plain.locator("pre code").first().textContent(), path);
      }
    }
    await inspect(page, path);
    await fits(page, path);
    await page.setViewportSize({ width: 320, height: 820 });
    await fits(page, path);
    await page.addStyleTag({ content: ":root{font-size:200% !important}" });
    await fits(page, path + " at 200% text");
    await page.setViewportSize({ width: 1280, height: 850 });
  }
  assert.ok(lessons >= 12);
  console.log(routes.length, "pages checked,", lessons, "lessons with scripts disabled");
  await plain.close();
  await page.close();
}
async function checkProgress(context) {
  const page = await context.newPage();
  await visit(page, "/kurssit/oma-verkkosivu/muutosten-vertailu");
  await page.locator(".practice [data-correct=true] summary").click();
  assert.ok(!(await page.locator("#complete").isChecked()));
  const read = () => page.evaluate(() => localStorage.getItem("jeesitiimi.study.v1"));
  assert.equal(await read(), null);
  await page.locator("#remember").check();
  await page.locator("#complete").check();
  const pair = page.locator(".language a");
  if (await pair.count()) {
    await pair.click();
    assert.equal(await page.locator("article").getAttribute("data-lesson"), "compare");
    assert.ok(await page.locator("#complete").isChecked());
  }
  const other = await context.newPage();
  await visit(other, "/kurssit/verkkoon");
  await other.locator(".primary").click();
  assert.equal(await other.locator("article").getAttribute("data-lesson"), "prepare");
  await other.locator("#complete").check();
  await visit(page, "/kurssit/oma-verkkosivu");
  await page.locator("[data-continue]").click();
  assert.ok(await page.locator("#complete").isChecked());
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.locator("#clear").click();
  assert.ok(await read());
  page.once("dialog", (dialog) => dialog.accept());
  await page.locator("#clear").click();
  await other.waitForFunction(() => !document.querySelector("#remember").checked);
  await other.locator("#complete").check();
  assert.equal(await read(), null);
  console.log("Language switch, independent progress and two-tab reset checked");
}
try {
  browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ["--disable-background-networking", "--no-default-browser-check"],
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 850 } });
  context.setDefaultTimeout(10000);
  context.on("page", (page) => page.on("pageerror", (error) => errors.push(String(error))));
  await context.route("**/*", (route) => {
    if (new URL(route.request().url()).origin === base) return route.continue();
    errors.push("External request on " + route.request().frame().url());
    return route.abort();
  });
  await checkPages(context);
  await checkProgress(context);
  assert.deepEqual(errors, []);
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
