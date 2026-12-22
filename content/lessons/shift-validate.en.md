---
lang: en
id: shift-validate
slug: request-contract
title: "Validate the request on the server"
goal: "Separate malformed input from a well-formed but stale update."
status: published
check:
  prompt: "Which value is a valid version before comparing it with current state?"
  answer: 0
  options:
    - ["Integer zero","The first read returns version zero."]
    - ["Boolean false","The contract requires an actual integer."]
    - ["The string \"0\"","The server should not coerce strings to numbers."]
---

## Exercise

Read the first loop in verify. It sends JSON requests to the local API without using the form. Fix TODO 1 in change. Require a dictionary with exactly team and version. Accept blue or green. The version must be an integer from zero through two to the power of 63 minus two, leaving room for an increment.

Reject Booleans, strings and extra fields. Return 400 and bad before writing to the database. Insert the following cases immediately after the initial assignment inside verify.

```python
for value in ["0", 0.5, None]:
    assert call({"team": "blue", "version": value}) == (400, initial, "bad")
assert call({"team": "blue", "version": 0, "extra": 1}) == (400, initial, "bad")
```

## Check your work

Run **python shifts.py --test** without optimisation. The first failure should move to Stale edit. Confirm that malformed requests return the unchanged state. Why can a well-formed version 7 still be wrong?

<details><summary>Compare with a model answer</summary><p>Check the dictionary type and exact key set first. Require the precise int type because bool would pass an isinstance check. Compare against the current revision when writing.</p></details>
