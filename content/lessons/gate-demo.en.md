---
lang: en
id: gate-demo
slug: assessment
title: "Conduct a release review"
goal: "Prove the decision is independent of the original version numbers."
status: published
check:
  prompt: "What does exit code 0 prove here?"
  answer: 0
  options:
    - ["All defined expectations were met.","An expected block counts as a passing test."]
    - ["The real environment was updated.","The program only computes decisions."]
    - ["Every possible rollback will succeed.","The cases cover a limited set of conditions."]
---

## Independent assessment

Add two cases to the cases array without changing the existing ones. Set candidate, built and preview to r9 and live to r8. In the first case leave the old approval unchanged. In the second approve r9 and simulate a confirmed failure.

Record both expectations before running the commands. Attach the results and justify the decisions. Identify a responsible role and one condition that should stop a real rollout.

```powershell
node pipeline.mjs --test
$LASTEXITCODE
```

## Check your work

Require 14 passing tests and exit code 0. Compare with the 12-test reference. Verify your new test would fail if the rollback version were hard-coded to r6.

<details><summary>Compare with a model answer</summary><p>The first decision is BLOCK approval. The second is ROLLBACK r8. The on-call engineer checks compatibility and stops a rollback if the older application cannot read the current database.</p></details>

[Reference · nodejs.org](https://nodejs.org/api/test.html)
