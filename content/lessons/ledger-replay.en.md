---
lang: en
id: ledger-replay
slug: invariant
title: "Prove that capacity is conserved"
goal: "Verify an invariant after each successful state change."
status: published
check:
  prompt: "What do two separate replay calls test?"
  answer: 1
  options:
    - ["Network latency","The exercise processes an in-memory list."]
    - ["Whether state leaks into the next run","The same input requires the same initial conditions."]
    - ["File permissions","The function opens no files."]
---

## Exercise

Add the condition below at TODO 4 after the booking and cancellation branches meet. Run the test. Then in a separate copy always restore a single seat during cancellation. Identify the first event that breaks the condition.

Restore the code. Run replay twice with the same input and compare every return value. Try an empty list with capacity zero.

```python
assert 0 <= free <= capacity and free + sum(active.values()) == capacity
```

## Check your work

Explain why the invariant alone cannot prove the identity of bookings. Check decision order and active keys as well. Use assertions for tests and retain input validation in the application logic.

<details><summary>Compare with a model answer</summary><p>Restoring just one seat breaks the equation at c. A total alone misses swapped identifiers. Each call starts with fresh state.</p></details>
