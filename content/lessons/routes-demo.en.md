---
lang: en
id: routes-demo
slug: handover
title: "Deliver a checker and migration decision"
goal: "Prove that a new route defect blocks acceptance after earlier tests pass."
status: published
check:
  prompt: "What remains unproven by a local OK?"
  answer: 0
  options:
    - ["The deployed service’s actual response","The checker relies on a supplied page list."]
    - ["Whether a rule points to itself","A self-redirect is detected as a loop."]
    - ["Whether the model reaches a listed page","That is a condition for OK."]
---

## Independent assessment

Add /winter as a required bookmark. Run three separate cases against the repaired data. Omit its rule, redirect it to itself and finally redirect it temporarily to /trails. Capture traces and exit codes.

Add a case where two hops end at a missing page. Record which state takes priority. Deliver the checker, proposed rule text, tests and a list of observations still required on the real service. Keep the exercise local.

## Check your work

The model covers the original seven starts. Demonstrate the extra case separately. Review destination relevance and status by hand too. The tool does not open pages.

<details><summary>Compare with a model answer</summary><p>The new bookmark gives MISSING and 1, LOOP and 1, then OK and 0. A missing destination outranks the chain warning. Verify HTTP status, Location and destination content separately in a real environment.</p></details>
