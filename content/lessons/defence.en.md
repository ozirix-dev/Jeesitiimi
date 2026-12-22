---
lang: en
id: defence
slug: defence
title: "Defend the solution under a changed requirement"
goal: "Hand over reproducible evidence and justify a new capacity limit."
status: published
check:
  prompt: "What demonstrates adaptation to the new requirement?"
  answer: 2
  options:
    - ["Keep the earlier expectations unchanged.","The four-seat result has changed."]
    - ["Treat every larger group as invalid.","Five to nine remain valid requests that exceed capacity."]
    - ["Update the label and limit, then retest 3 and 4.","This checks that the visible instruction matches behaviour."]
---

## Independent assessment

Assemble the original observations, two fixes, acceptance table and release note locally. Write instructions another maintainer can follow without you.

A new requirement reduces capacity to three. Test the change in a separate copy. Update the field label and demonstrate which expectations change. Retain the four-seat version for comparison. Keep everything local.

## Check your work

Use the criteria below. Award a point only for evidence someone else can reproduce. Complete missing checks before handover. A reasoned decision to block release can be correct.

<details><summary>Compare with a model answer</summary><p>Three is accepted, four changes to Full and 04 remains Invalid. The link target is unchanged. Record local verification separately from a production decision.</p></details>
