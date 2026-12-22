---
lang: en
id: gate-rollback
slug: rollback
title: "Distinguish failure from missing evidence"
goal: "Choose different actions for a confirmed fault and an absent measurement."
status: published
check:
  prompt: "The observation is missing. Which decision matches this contract?"
  answer: 1
  options:
    - ["KEEP r7","The new version has not been verified."]
    - ["HOLD","More information is needed before proceeding."]
    - ["ROLLBACK r6","This contract requires a confirmed failure for rollback."]
---

## Exercise

Replace the final TODO. Require a valid live identifier different from the candidate before a trial. Otherwise return `BLOCK fallback`. Then simulate the observation. For failed return ROLLBACK and the previous identifier separated by a space. For healthy keep the new version. Otherwise return HOLD and request another observation.

Write down what you would check before approving a real rollback.

```powershell
node pipeline.mjs
```

## Check your work

All 12 tests should pass. Explain unknown and red separately. In this simulation a rollback is a recommendation.

<details><summary>Compare with a model answer</summary><p>An unknown state pauses progress. A confirmed failure suggests reverting to r6. Before a real rollback, check that the old application can still read the current database schema.</p></details>

[Reference · nodejs.org](https://nodejs.org/api/test.html)
