---
lang: en
id: gate-repro
slug: reproduce
title: "Reproduce an incorrect release decision"
goal: "Read a local pipeline simulation and spot an unsafe approval."
status: published
check:
  prompt: "Which result shows that an approval was correctly blocked?"
  answer: 2
  options:
    - ["stale KEEP r7 ERROR","The test detected an incorrect approval."]
    - ["green KEEP r7 OK","This checks only the successful path."]
    - ["stale BLOCK approval OK","The old approval stopped the release as expected."]
---

## Exercise

Download pipeline.mjs into an empty folder. Read release and cases before running it. Each case changes one or more inputs and compares the decision with an expectation. Nothing gets deployed.

Run both commands separately using Node.js. Record the green and stale cases and the exit code of the second command in PowerShell.

```powershell
node pipeline.mjs
node pipeline.mjs --test
$LASTEXITCODE
```

## Check your work

Only one of the 12 initial cases passes. ERROR means the decision differed from the expectation. A correctly blocked release will eventually show OK.

<details><summary>Compare with a model answer</summary><p>Both cases initially return KEEP r7 even though stale has approval for r6. The test run exits with code 1. Keep the original expectations intact.</p></details>

[Reference · nodejs.org](https://nodejs.org/api/test.html)
