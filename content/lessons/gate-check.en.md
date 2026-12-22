---
lang: en
id: gate-check
slug: checks
title: "Require both test results"
goal: "Block progress if a required value is missing or of the wrong type."
status: published
check:
  prompt: "Why is a simple truthiness check insufficient?"
  answer: 1
  options:
    - ["true and \"true\" are always equal.","Strict equality distinguishes their types."]
    - ["The string \"false\" is truthy.","Any non-empty string is truthy in JavaScript."]
    - ["A missing result means success.","An absent result is no evidence that a test passed."]
---

## Exercise

Replace the first TODO in decide. Accept unit and integration results only if both are exactly the boolean true. Otherwise return `BLOCK tests`. Use optional chaining to handle an absent checks object.

Run the tests and sketch a fourth negative input for an entirely missing object.

```powershell
node pipeline.mjs --test
```

## Check your work

The original green, unit, missing and string cases pass. A stale approval still causes a failure.

<details><summary>Compare with a model answer</summary><p>Check x.checks?.unit !== true and x.checks?.integration !== true. If either condition holds, return the block immediately. This also handles a null checks value.</p></details>

[Reference · nodejs.org](https://nodejs.org/api/test.html)
