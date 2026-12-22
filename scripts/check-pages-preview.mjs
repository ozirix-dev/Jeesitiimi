import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// The preview must serve this build. Never follow a redirect to another site.
const base = "http://127.0.0.1:18788";
let requests = 0;
async function get(path, status) {
  const response = await fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(10000) });
  requests++;
  assert.equal(response.status, status, path);
  return response;
}
async function sameFile(path, file, status = 200) {
  const response = await get(path, status);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.ok(bytes.equals(readFileSync("dist/" + file)), path + " differs from " + file);
}
async function redirect(path, expected, status = 308) {
  const response = await get(path, status);
  await response.body?.cancel();
  assert.equal(response.headers.get("location"), expected, path);
}

const files = readdirSync("dist", { recursive: true })
  .map((name) => name.replaceAll("\\", "/"))
  .filter((name) => name.endsWith(".html"));
assert.ok(files.includes("index.html") && files.includes("en/index.html"), "Build the site first");
for (const file of files) {
  const path = "/" + file.replace(/(?:\bindex)?\.html$/, "");
  await sameFile(path, file);
  await redirect("/" + file, path);
  if (path === "/en/") await redirect("/en", path);
  if (!path.endsWith("/")) await redirect(path + "/", path);
}
for (const prefix of ["", "en/"]) {
  for (const missing of ["missing-page", "missing-page/", "images/missing.png"]) {
    await sameFile("/" + prefix + missing, prefix + "404.html", 404);
  }
  await redirect("/" + prefix + "search/?q=Git", "/" + prefix + "search?q=Git");
}
for (const file of [
  "robots.txt",
  "sitemap.xml",
  "search-fi.json",
  "search-en.json",
  "images/og-default.svg",
]) {
  await sameFile("/" + file, file);
}
for (const slug of ["", "/demo"]) {
  for (const end of ["", "/"]) {
    await redirect("/reseptit" + slug + end, "https://ozirix-dev.github.io/Reseptit" + slug + "/", 301);
  }
}
console.log("Local Pages preview:", files.length, "HTML files,", requests, "HTTP checks passed");
