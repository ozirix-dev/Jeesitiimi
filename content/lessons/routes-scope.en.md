---
lang: en
id: routes-scope
slug: migration-map
title: "Map the proposed site move"
goal: "Separate old bookmarks, current pages and redirect rules."
status: published
check:
  prompt: "Why keep a separate list of bookmarks?"
  answer: 2
  options:
    - ["All bookmarks are new pages.","An old address may require a redirect."]
    - ["The list changes DNS records.","The checker makes no network requests."]
    - ["An old address might be entirely absent from the rules.","The rule sources cannot reveal forgotten bookmarks."]
---

## Exercise

Save **routes.mjs** in a practice folder. Read live, bookmarks and source. Draw an arrow from each bookmark to the next address. Continue until you reach a page, a missing destination or the same path again.

This offline exercise models a subset of the Cloudflare Pages static _redirects file. A chain longer than one redirect fails this project’s own acceptance rule.

```bash
node routes.mjs
node routes.mjs --test
```

## Check your work

Run both commands. Why does the first report incorrectly show only OK rows? Save the failed test. Identify a known old address with no rule at all.

<details><summary>Compare with a model answer</summary><p>The starter trace always returns OK. The path /guide lacks both a rule and a live page. /walk goes directly to a page, /lake takes two hops and /loop returns to itself.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/redirects/)
