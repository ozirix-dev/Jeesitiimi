---
lang: en
id: checks
slug: checks
title: "Match results to the right revision"
goal: "Decide whether the available checks actually cover the current proposal."
status: published
check:
  prompt: "The new test is queued. What can you conclude?"
  answer: 0
  options:
    - ["One required result is missing","A pending check does not have a final result yet."]
    - ["The change is definitely broken","The earlier failure is tied to another revision."]
    - ["The markup check is enough","This example also requires a navigation test."]
---

## Read the test results

The current proposal is **b42c102**. This fictional project requires a markup check and a browser test on the same proposed revision.

```text
a42c101   markup      PASS
a42c101   navigation  FAIL
b42c102   markup      PASS
b42c102   navigation  PENDING
```

Write down what the evidence establishes and what remains open. Keep successes on older revisions separate.

## Specify the browser test

Open the right revision. Verify the visible label, focus the link with Tab and press Enter. Compare the address fragment with the heading id. Also open the old direct #kohde address separately. Name the heading that both paths should reach.

## Check your work

Reconsider your decision if navigation passes on that revision. Check what it actually tested. The rules here belong to this example project.

<details><summary>Compare with a model answer</summary><p>Wait for navigation on b42c102. Confirm the test covers the new link and the old direct address. Both should reach the Rantapolku heading. Verify that the proposal’s revision is still current.</p></details>
