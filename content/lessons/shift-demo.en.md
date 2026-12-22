---
lang: en
id: shift-demo
slug: third-team
title: "Add a third team and protect stale views"
goal: "Deliver a bilingual change that preserves the conflict rules."
status: published
check:
  prompt: "Why must C confirm again?"
  answer: 2
  options:
    - ["Amber blocks every future edit.","Team colour does not change the rule."]
    - ["Each conflict increments the version.","The version only increases on successful writes."]
    - ["B updated the shift after C’s last read.","Version 1 is stale again."]
---

## Independent assessment

Add team amber with the display names Keltainen and Amber. First write a test that accepts the new team at the current revision and blocks an older team using an obsolete version. Continue rejecting unknown team red. Update the selection, display names and server allowlist.

On a fresh service open three tabs before any saves. A saves Blue. B tries Amber and C tries Green. B confirms first. C then tries again using the previously refreshed state. Record every decision before confirming anything else.

Package the committed change and write reproduction instructions with expected and observed results. The reference solution covers only the original two teams.

## Check your work

Check both languages and verify that C’s second attempt encounters another conflict. Explain what data disappears when the service stops. Include the archive revision and separate local evidence from untested production conditions.

<details><summary>Compare with a model answer</summary><p>The statuses are 200, 409, 409, 200 and 409. After B confirms, Amber owns version 2. C tried version 1. Only a new explicit confirmation should replace Amber.</p></details>
