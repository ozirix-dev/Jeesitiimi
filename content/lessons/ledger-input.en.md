---
lang: en
id: ledger-input
slug: validate-events
title: "Set the JSON event contract"
goal: "Reject invalid data before it affects the identifier history."
status: published
check:
  prompt: "Why test the value true separately?"
  answer: 0
  options:
    - ["Python bool is a subclass of int.","An isinstance check alone may accept a Boolean."]
    - ["All JSON numbers are strings.","JSON distinguishes numbers and Boolean values."]
    - ["True means two seats.","The contract excludes Boolean values."]
---

## Exercise

Fix valid at TODO 1. Accept only dictionaries whose id passes the supplied token check. A booking has exactly id, op and seats. A cancellation has exactly id, op and ref. Validate the reference with token too.

Require a positive integer. JSON true becomes a Python Boolean, so check the exact type. An invalid record returns invalid without claiming the identifier. Assume successful JSON parsing.

```python
assert valid({"id": "x", "op": "book", "seats": 1})
assert not valid({"id": "x", "op": "book", "seats": True})
assert not valid({"id": "y", "op": "cancel", "ref": ""})
```

## Check your work

Insert these checks before the main block and run the file. SAMPLE can still fail. Try a missing field, a negative count and an extra field too.

<details><summary>Compare with a model answer</summary><p>Compare the key set with the allowed set before indexing. Check type(row["seats"]) is int before the numeric bound. Valid structure does not guarantee availability.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/json.html)
