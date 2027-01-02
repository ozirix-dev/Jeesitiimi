---
lang: en
id: revision
slug: revision
title: "Respond as the author"
goal: "Limit the correction to one issue and show the reviewer what changed since their review."
status: published
check:
  prompt: "Why compare the full proposal with the original version too?"
  answer: 2
  options:
    - ["It eliminates the need for a browser test","A diff shows code changes. Behaviour still needs verification."]
    - ["It automatically transfers approval","A fresh comparison does not grant approval."]
    - ["The latest fix could leave other problems untouched","A small correction only describes part of the full proposal."]
---

## Switch roles

You are now the author. The reviewer asked you to preserve the heading’s id. Keep the new label **Avaa reitti** (Open route) and fix the link in your draft. Compare your result with the change from a42c101 to **b42c102** below.

```diff
-<a href="#reitti">Avaa reitti</a>
+<a href="#kohde">Avaa reitti</a>
 <h2 id="kohde">Rantapolku</h2>
```

## Compare from two starting points

1. Compare the new revision to the previous proposal. Which bug was fixed?
2. Compare the whole proposal with the original version, which had the label Katso kohde and the target #kohde. Did anything except the wording change?
3. Reply to the reviewer. Refer to the new ID and distinguish completed checks from the behaviour you still need to test.

## Check your work

Make clear which claims come from reading code. Only report browser testing you actually performed.

<details><summary>Compare with a model answer</summary><p>In b42c102 I restored href to match the original kohde id. The diff against the original now shows just a label change. I will test both navigation paths in the browser and request another review.</p></details>
