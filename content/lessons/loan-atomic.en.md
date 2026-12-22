---
lang: en
id: loan-atomic
slug: transaction
title: "Undo the first deduction when the second fails"
goal: "Treat two stock updates and one loan record as a single transaction."
status: published
check:
  prompt: "Where should Shortage be handled?"
  answer: 0
  options:
    - ["Outside the database block","The exception can trigger rollback before the response is built."]
    - ["After committing the first deduction","That would preserve a partial change."]
    - ["Only in the interface","The browser cannot roll back a server transaction."]
---

## Exercise

Trace a request for two of each. The tent update succeeds. The lamp update changes no rows. At TODO 2 the starter returns 409 directly from inside with db. Leaving the block normally can commit the earlier change.

Replace that return with a Shortage exception. Let it leave the database block and handle it in the outer except branch. Keep both updates and the loan insert in one block without an intermediate commit.

Run the test. In a separate copy restore the original early return and compare results.

## Check your work

Use the subsequent GET to confirm that three tents remain after rejection. Check the successful loan and the attempt after the last lamp too. A 409 alone is insufficient.

<details><summary>Compare with a model answer</summary><p>The starter leaves one tent after returning normally. When Shortage leaves the transaction the earlier deduction rolls back. A shortage is expected. Other database errors should remain distinguishable.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
