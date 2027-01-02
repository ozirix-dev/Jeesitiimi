---
lang: en
id: html
slug: first-page
title: "Open your first HTML page"
goal: "Write a page and test a link to a heading."
status: published
check: {"prompt":"Your heading changed but the tab still says Retkivihko. What did you edit?","answer":0,"options":[["The h1 element","The page displays h1. The browser tab uses the title element."],["The title element","That would change the tab label. Look for the main heading in the body."],["The link’s href value","The href value sets the link destination. It leaves the heading alone."]]}
---

## Create the file

Choose **New File** in the VS Code sidebar. Create **index.html** in the practice folder. If it already exists, stop and check the folder. Both course languages use this short Finnish trail journal so you can switch at any point.

```html
<!doctype html>
<html lang="fi">
<head>
  <meta charset="utf-8">
  <title>Retkivihko</title>
</head>
<body>
  <h1>Retkivihko</h1>
  <a href="#kohde">Katso kohde</a>
  <h2 id="kohde">Lähimetsä</h2>
  <p>Polku alkaa sillalta.</p>
</body>
</html>
```

The link **Katso kohde** (View destination) points to **Lähimetsä** (Nearby forest). Save the file and open it from File Explorer in a browser. The address refers to a local file. It is not online.

## Try it yourself

Change Retkivihko in the h1 heading only. Leave title alone. Save, refresh and click the link.

## Check your work

The heading changed, the tab title stayed the same and the address ends with #kohde.

<details><summary>Need a hint?</summary><p>The tab title lives in head. The visible heading lives in body.</p></details>

<details><summary>Show the solution</summary><p>Check for an accidental .txt suffix. The text after the hash in href must match the target id.</p></details>
