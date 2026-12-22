---
lang: en
id: red-test
slug: failing-test
title: "Read a failing test"
goal: "Tell an assertion failure from a problem starting the test runner."
status: published
check:
  prompt: "Which evidence identifies the boundary defect?"
  answer: 1
  options:
    - ["The shell could not find node.","This indicates an environment problem."]
    - ["The last seat assertion ran and failed.","The observed false contradicts the contract."]
    - ["The file was missing.","The tests never ran."]
---

## Exercise

Run the starter with the command below. Record the failing test name, expected value and actual value. Immediately inspect **$LASTEXITCODE** in PowerShell or **echo $?** in Bash.

If the file cannot be found, check the directory and extension before drawing conclusions about the application.

```bash
node --test release.test.mjs
```

## Check your work

Identify the comparison that rejects an exact fit. Explain why the sold-out test can still pass.

<details><summary>Compare with a model answer</summary><p>The last seat test expects true and receives false. A strict less-than comparison excludes equality. The runner reports failure through a nonzero exit code.</p></details>

[Reference · nodejs.org](https://nodejs.org/api/test.html)
