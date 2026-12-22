---
lang: en
id: api-test
slug: service-evidence
title: "Prove the booking contract"
goal: "Provide executable evidence for the responses and final database state."
status: published
check:
  prompt: "What proves both responses and state within one run?"
  answer: 0
  options:
    - ["Check each call and query the final table.","This catches a correct status with a missing update."]
    - ["Only the first 201","The response alone cannot establish database state."]
    - ["A fresh program launch","A new process creates a fresh database."]
---

## Independent assessment

Replace the starter's final prints with your own assertions. Check an unknown trip first, then two attempts at the last seat and finally every row. Run Python without optimisation flags.

In a separate copy change free > 0 to free > 1. Show which assertion detects the fault. Restore the condition and repeat.

## Check your work

Submit the code, outcomes of both runs and one limitation. If you checked only responses, add a query that can reveal an incorrect balance or unexpected row.

<details><summary>Compare with a model answer</summary><p>The example checks the responses and the entire table. The altered condition prevents the last booking, breaking the first R1 assertion. Concurrent clients require a separate test.</p>

```python
assert reserve("R2") == 404
assert reserve("R1") == 201
assert reserve("R1") == 409
assert db.execute("SELECT * FROM trips").fetchall() == [("R1", 0)]
print("PASS")
```

</details>
