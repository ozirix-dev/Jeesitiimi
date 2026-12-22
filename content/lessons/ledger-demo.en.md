---
lang: en
id: ledger-demo
slug: capacity-change
title: "Hand over a verifiable event processor"
goal: "Explain the outcome with a new capacity and a different event order."
status: published
check:
  prompt: "Which limitation belongs in the handover?"
  answer: 2
  options:
    - ["The result persists on a server.","The exercise has no server."]
    - ["Event order never matters.","Cancellation timing determines whether b succeeds."]
    - ["Retry detection lasts for one replay.","Separate processes have no shared event history."]
---

## Independent assessment

Add a four-seat case to check using the same seven events. Then move c before the first b attempt and try that order with the original capacity of three. Work on a copy of the list.

Record all decisions, active bookings and free seats for both runs. Also test conflicting content and a valid request reusing the ID of an invalid record. Deliver your code and reproduction steps.

## Check your work

The reference covers the original three-seat contract. Include your new tests separately. Explain what would be missing if two processes handled messages concurrently.

<details><summary>Compare with a model answer</summary><p>At four seats b succeeds, a is cancelled and e cannot fit. Two seats remain. Cancelling earlier at capacity three also allows b but leaves one seat. Only b remains active in both cases.</p></details>
