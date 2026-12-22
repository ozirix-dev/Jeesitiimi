---
lang: en
id: automation
slug: stop-on-failure
title: "Block packaging when tests fail"
goal: "Use the runner exit code to control a later step."
status: published
check:
  prompt: "Which behaviour shows that the gate works?"
  answer: 0
  options:
    - ["A failed test prevents packaging.","The dependent step is blocked."]
    - ["A failure prints a warning and continues.","The faulty package can still be produced."]
    - ["Packaging runs first.","There is no test result yet."]
---

## Exercise

Run the PowerShell block with a working copy and then a deliberately broken one. Use the correct filename each time. The last line simulates packaging locally.

Describe how to transfer the same condition into a CI workflow. Identify the job that packaging depends on and the outcome it requires.

```powershell
node --test release.test.mjs
if ($LASTEXITCODE -ne 0) { throw 'Tests failed' } else { 'PACKAGE' }
```

## Check your work

Only a passing run may print PACKAGE. Verify the failing case too. Keep this rehearsal local.

<details><summary>Compare with a model answer</summary><p>Check the exit code immediately. A package job can declare the test job in needs and rely on successful completion before running. Keep publication approval separate.</p></details>

[Reference · docs.github.com](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
