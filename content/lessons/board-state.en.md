---
lang: en
id: board-state
slug: gate-selection
title: "Read an unambiguous gate selection"
goal: "Prevent conflicting links from silently choosing one gate."
status: published
check:
  prompt: "Why is reading only the first value insufficient?"
  answer: 1
  options:
    - ["It sorts departures incorrectly.","Parsing and sorting are independent steps."]
    - ["It loses evidence of a second selection.","The number of values is part of the rule."]
    - ["It rules out empty gates.","C is permitted even with no departures."]
---

## Exercise

Fix gateFrom at TODO 1. Its input is a fragment starting with a hash sign or an empty string. Drop the first character and collect every gate value. Require exactly one value from all, A, B and C. Ignore unrelated parameters. Ambiguous input should show all departures.

Test the cases below. Avoid rewriting the navigation links based on invalid input.

```text
#gate=B              B
#gate=b              all
#gate=A&gate=C       all
#lang=fi&gate=C      C
```

## Check your work

Run checks should now reach the Selection failure. Also try #gate=A&gate=A. Even two identical values are ambiguous under this contract.

<details><summary>Compare with a model answer</summary><p>Use getAll on URLSearchParams. Check the array length before accepting the first value. Gate names are case-sensitive.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/getAll)
