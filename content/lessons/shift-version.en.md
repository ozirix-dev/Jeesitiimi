---
lang: en
id: shift-version
slug: conditional-update
title: "Make the version part of the update"
goal: "Ensure that a stale edit changes neither the team nor the version."
status: published
check:
  prompt: "Why is a lock alone insufficient?"
  answer: 2
  options:
    - ["A lock clears the revision.","The row changes only when written."]
    - ["A lock blocks all future reads.","The service releases it after handling the operation."]
    - ["A user can act on previously read data.","Sequential requests may still refer to the same old version."]
---

## Exercise

At TODO 2 update the SQL condition. Match shift 1 only when its stored version equals the supplied version. Bind team and version in placeholder order. Increment the version in the same statement.

Inspect rowcount. Row 1 always exists here, so zero changed rows indicate a conflict. Retain the 409 and stale response. The handler includes the latest state.

In a separate copy temporarily make the condition always true while retaining two bound parameters. Observe the test failure and restore the working condition.

## Check your work

Test both variants. With the correct condition a GET after the conflict still shows Blue and version 1. Only a confirmed request may produce version 2. A lock serialises service operations. This test concerns stale reads.

<details><summary>Compare with a model answer</summary><p>Use WHERE id=1 AND version=? and the pair (data["team"], data["version"]). The stale request matches no row. A lock alone cannot tell what version the browser saw earlier.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409)
