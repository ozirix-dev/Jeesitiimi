---
lang: en
id: inspect
slug: inspect
title: "Find the hidden regression"
goal: "Read a diff to distinguish a visible label change from a change to the link destination."
status: published
check:
  prompt: "What is the strongest evidence of the bug?"
  answer: 0
  options:
    - ["The href points to a missing id","The only id is kohde. Nothing matches the new value."]
    - ["The page did not scroll","The heading might already be visible even when the link works."]
    - ["The link text changed","The request explicitly asks for a new label."]
---

## Open the comparison

GitHub lists modified files under **Files changed**. This is the entire change to index.html in a42c101. A minus removes a line and a plus adds one. The third line is unchanged. The label changes from **Katso kohde** (View destination) to **Avaa reitti** (Open route).

```diff
-<a href="#kohde">Katso kohde</a>
+<a href="#reitti">Avaa reitti</a>
 <h2 id="kohde">Rantapolku</h2>
```

## Predict the effect

Compare the link label and href separately. There are no other IDs on this page. What happens when someone opens the old address directly? What happens when a visitor follows the new link?

For a local experiment, copy just the added line without its plus sign and the unchanged heading into an empty practice HTML file. Open it and follow the link. If the heading is already visible, scrolling alone cannot prove success.

## Check your work

Name two changes and connect one of them to a requirement it breaks. The [GitHub review guide](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request) describes line comments.

<details><summary>Compare with a model answer</summary><p>The wording changed as requested. The new link points to #reitti, which has no target. The original #kohde address still works directly. Correct href and keep the heading’s id.</p></details>
