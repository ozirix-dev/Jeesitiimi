---
lang: en
id: release-gate
slug: artifact-identity
title: "Verify the release candidate"
goal: "Connect a test result to the exact package under review."
status: published
check:
  prompt: "Why is the successful preview insufficient?"
  answer: 2
  options:
    - ["A preview can never show defects.","A preview is useful for the right artifact."]
    - ["The tests failed.","The recorded tests passed for r19."]
    - ["It covers the wrong revision.","The preview belongs to build-702 from r18."]
---

## Exercise

Read the fictional run below. The source, tested revision and package must identify the same change. A successful preview and owner approval are also required.

List every missing condition. What if the candidate changes after approval?

```text
candidate r19
tests     r19 PASS
package   r18 build-702
preview   build-702 PASS
approval  pending
```

## Check your work

Identify the build actually previewed. Decide what evidence must be collected again for the intended revision.

<details><summary>Compare with a model answer</summary><p>The package and preview belong to r18. Tests cover r19 and approval is pending. Build r19, preview that artifact and obtain approval for it. Recheck a changed candidate.</p></details>
