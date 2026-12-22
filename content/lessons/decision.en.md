---
lang: en
id: decision
slug: decision
title: "Make a defensible review decision"
goal: "Review a new case independently and reconsider your recommendation as the evidence changes."
status: published
check:
  prompt: "What does the successful click test alone prove?"
  answer: 1
  options:
    - ["Old addresses also work","The test never opened the old address."]
    - ["The tested new link works","The finding applies to the tested path and version only."]
    - ["The revision can be merged","Merge permissions and requirements are separate checks."]
---

## Final task 57

The request changes a link label to **Näytä kartta** (Show map). The existing direct address **#kartta** must keep working. On the newest revision **c57a101**, the markup check and click test both passed. The test only followed the link visible on the page.

```diff
-<a href="#kartta">Kartta</a>
-<h2 id="kartta">Reittikartta</h2>
+<a href="#polku">Näytä kartta</a>
+<h2 id="polku">Reittikartta</h2>
```

Make a decision. Write one observation, its impact and a minimal fix. Explain what the passing test missed.

## New evidence

The author restores kartta in both places. The new revision is **d57a102**. The markup check passed. A combined test of the direct address and visible link is still running. What are you waiting for? What would justify approval?

## Assess your work

You can apply the skill if you can find the problem despite passing checks, request a precise fix and recognise when the revised proposal is ready. This is a practice decision. Merging in a real project requires separate permission.

<details><summary>Compare with a model answer</summary><p>Request changes on c57a101. The new link works but the shared #kartta address lost its target. Preserve the old identifier in both the link and the heading. Wait for both paths to pass on d57a102 and approve only if the scope is still correct and the reviewed version is current.</p></details>
