---
lang: en
id: atomic
slug: conditional-write
title: "Claim the last seat in one update"
goal: "Explain how the condition and change share a single write."
status: published
check:
  prompt: "What ties the seat check to the decrement?"
  answer: 0
  options:
    - ["The free > 0 condition in UPDATE","The database checks it as part of the write."]
    - ["The first print statement","Printing happens after the operation."]
    - ["Returning 201","The status describes success after the write."]
---

## Exercise

Draw a timeline for two consecutive R1 calls. Record free before the write, the affected row count and free afterwards. Temporarily insert print(changed) just after the rowcount line at the same indentation as changed.

Compare this with two readers that could both observe one seat before deciding to grant it. Which decision is handled by the database?

## Check your work

Distinguish the two reasons for changing zero rows. Identify one scenario that consecutive calls cannot test.

<details><summary>Compare with a model answer</summary><p>R1 changes from one to zero once. The second update fails its condition. SELECT separates a full trip from a missing one. This test does not measure lock errors across concurrent connections.</p></details>

[Reference · www.sqlite.org](https://www.sqlite.org/lang_transaction.html)
