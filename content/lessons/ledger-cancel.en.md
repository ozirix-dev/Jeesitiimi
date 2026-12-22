---
lang: en
id: ledger-cancel
slug: cancellations
title: "Release a booking only once"
goal: "Handle cancellation and a missing reference without corrupting availability."
status: published
check:
  prompt: "Where should the restored amount come from?"
  answer: 0
  options:
    - ["The original active booking","It matches the amount previously deducted."]
    - ["A seats field on the cancellation","That field falls outside the cancellation contract."]
    - ["The entire capacity","Other bookings may still be active."]
---

## Exercise

Replace TODO 3. Use ref to retrieve and remove the active booking together. If the reference is absent, append unknown and continue. Otherwise restore exactly the original amount and append cancelled.

Compare c with d. Then repeat c unchanged and compare the responses. Work on a separate test list.

## Check your work

A second cancellation ID must never push capacity above three. Explain how replaying the original message differs from a new cancellation attempt.

<details><summary>Compare with a model answer</summary><p>Use active.pop(row["ref"], None). Event c restores two seats. Event d is new but points to a removed booking and gets unknown. A repeated c stops in the retry branch.</p></details>
