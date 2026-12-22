---
lang: en
id: brief
slug: brief
title: "Scope the trail guide repair"
goal: "Translate user reports into observable acceptance criteria."
status: published
check:
  prompt: "Which change matches the brief?"
  answer: 0
  options:
    - ["Repair the link target and input handling.","Both have observable acceptance criteria."]
    - ["Redesign the entire page.","The report contains no visual design requirement."]
    - ["Only change the link wording.","The bookmark needs a working destination."]
---

## Exercise

A visitor opens an old bookmark, expedition.html#route, and cannot find the trail details. A party of four gets Full. Download the file into a new empty folder outside existing projects. Confirm the location and record the baseline locally using Git with an existing practice identity.

Trim surrounding whitespace. One digit from 1 to 4 gives Available, 5 to 9 gives Full and anything else gives Invalid. The Trail details link and the old bookmark must lead to the same heading. Record what you will leave out.

```bash
git init -b main
git add expedition.html
git commit -m "Record the original trail guide"
git rev-parse HEAD
```

## Check your work

Prepare columns for observation, expectation, actual result and decision. Retain the starting revision. If this folder belongs to another repository, switch to a separate practice folder before initialising.

<details><summary>Compare with a model answer</summary><p>Test the old bookmark, the internal link and the final seat separately. Include rejected inputs. Actual booking and domain changes remain outside the scope.</p></details>
