import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const executablePath = "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe";
assert.ok(existsSync(executablePath), "Brave for Windows is required");
assert.ok(process.argv[2]?.endsWith(".html") && existsSync(process.argv[2]), "Pass an offline edition");
const url = pathToFileURL(process.argv[2]).href;
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--disable-background-networking", "--no-default-browser-check"],
});
try {
  const context = await browser.newContext({ offline: true, viewport: { width: 320, height: 820 } });
  const page = await context.newPage();
  const errors = [];
  page.setDefaultTimeout(7500);
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("request", (request) => {
    if (/^https?:/.test(request.url())) errors.push(request.url());
  });
  const paths = readdirSync("dist", { recursive: true })
    .map((s) => s.replaceAll("\\", "/"))
    .filter((x) => x.endsWith(".html"))
    .map((x) => "/" + x.replace(/(?:\bindex)?\.html$/, ""));
  let lessons = 0;
  for (const path of paths) {
    await page.goto(url + "?p=" + path);
    const data = await page.evaluate(async () => {
      for (const img of document.images) {
        img.loading = "eager";
        await img.decode();
      }
      return {
        title: document.querySelector("h1")?.textContent,
        lang: document.documentElement.lang,
        overflow: document.documentElement.scrollWidth > innerWidth,
        lesson: document.querySelectorAll("[data-lesson]").length,
        invalid: document.querySelectorAll('a[href^="/"]').length,
      };
    });
    const online = readFileSync("dist" + path + (path.endsWith("/") ? "index.html" : ".html"), "utf8");
    const heading = online.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
    assert.ok(heading, path);
    const expected = await page.evaluate((html) => {
      const template = document.createElement("template");
      template.innerHTML = html;
      return template.content.textContent;
    }, heading);
    assert.equal(data.title, expected, path);
    assert.equal(data.lang, path.startsWith("/en/") ? "en" : "fi", path);
    assert.equal(data.invalid, 0, path);
    assert.ok(!data.overflow, path);
    lessons += data.lesson;
  }
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.goto(url + "?p=/search");
  await page.locator("#query").fill("Linux ja Docker");
  await page.locator("#results a").first().click();
  await page.locator('[data-step="container-demo"]').click();
  await page.locator("#remember").check();
  await page.locator("#complete").check();
  await page.locator(".language a").click();
  await page.locator('[data-lesson="container-demo"] .progress').waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.ok(await page.locator("#complete").isChecked());
  await page.locator(".practice [data-correct=true] summary").click();
  await page.locator(".evidence input").first().check();
  assert.match(await page.locator(".evidence output").innerText(), /1 \/ 6/);
  const download = page.waitForEvent("download");
  await page.locator(".kit a[download]").click();
  const file = await download;
  assert.equal(file.suggestedFilename(), "service.yaml");
  assert.equal(
    readFileSync(await file.path(), "utf8"),
    readFileSync("content/exercises/service.yaml.txt", "utf8").replaceAll("\r\n", "\n"),
  );
  await page.goto(url + "?p=/en/courses#maintenance");
  assert.equal(await page.locator(".containers .course-progress").innerText(), "1 / 6 lessons completed");
  await page.goto(url + "?p=/en/search");
  await page.locator("#query").fill("recovery point objective");
  await page.locator('#results a[href*="/en/glossary#"]').first().click();
  await page.locator(":target").first().waitFor({ state: "attached" });
  // Research files must download in both languages without network access,
  // and preserve the original bytes, including CRLF in the CSV evidence.
  const revoFiles = [
    "Revo-DiskMonitor-2026-12-31_15-56-31.csv",
    "Revo-DiskMonitor-2026-12-31_16-05-16.csv",
    "SHA256SUMS.txt",
    "Measure-DiskSpace.ps1",
  ];
  for (const route of ["/articles/revo-levytilatutkimus", "/en/guides/revo-disk-space-study"]) {
    await page.goto(url + "?p=" + route);
    for (const name of revoFiles) {
      const link = page.locator('a[download="' + name + '"]');
      assert.equal(await link.count(), 1, route + " " + name);
      const downloaded = page.waitForEvent("download");
      await link.click();
      const researchFile = await downloaded;
      assert.equal(researchFile.suggestedFilename(), name);
      assert.deepEqual(
        readFileSync(await researchFile.path()),
        readFileSync("dist/assets/revo/" + name),
        route + " " + name,
      );
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    paths.length,
    "offline pages,",
    lessons,
    "lessons, search, download, language switch and saved progress checked",
  );
} finally {
  await browser.close();
}
