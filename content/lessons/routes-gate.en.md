---
lang: en
id: routes-gate
slug: release-gate
title: "Separate checker tests from migration acceptance"
goal: "Demonstrate how a passing test can expose a failing migration."
status: published
check:
  prompt: "Why can --test print PASS while normal mode exits with 1?"
  answer: 1
  options:
    - ["Node skipped the tests.","PASS is printed after the assertions."]
    - ["The checker works and the initial data is faulty.","These answer two different acceptance questions."]
    - ["All original links work.","The original dataset contains several defects."]
---

## Exercise

At TODO 4 add every rule source after the required bookmarks. Deduplicate using Set. Run --test and then the normal check. Capture each exit code immediately.

At TODO 5 replace repair with your own rule text. Preserve /stop and /back. Shorten the chain, break the cycle and supply missing targets. The exercise owner assigns /guide to the root, /lake to the lake page and the remaining old paths to the trail list or an existing working destination.

```powershell
node routes.mjs --test
$LASTEXITCODE
node routes.mjs
$LASTEXITCODE
node routes.mjs --fixed
$LASTEXITCODE
```

## Check your work

Expect 0 from tests, 1 from the original dataset and 0 from the repaired one. Check all seven starts. Keep /lake temporary with status 302. Preserve the broken source for a second tester.

<details><summary>Compare with a model answer</summary><p>The test accepts a checker that finds the intended defects. Normal mode rejects data containing those defects. Use --fixed to check the revised rules separately.</p></details>

[Reference · nodejs.org](https://nodejs.org/api/assert.html)
