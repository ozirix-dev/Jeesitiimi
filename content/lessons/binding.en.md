---
lang: en
id: binding
slug: bind-values
title: "Pass the identifier as a parameter"
goal: "Keep the SQL statement separate from the value it processes."
status: published
check:
  prompt: "What fits one placeholder when trip is the string R1?"
  answer: 2
  options:
    - ["(trip)","Parentheses alone leave a two-character string."]
    - ["(trip, trip)","Two values cannot match one placeholder."]
    - ["(trip,)","This tuple supplies exactly one value."]
---

## Exercise

Return to the starter. Insert the example before the final prints. Find the placeholders in UPDATE and SELECT. Each receives one value. Try an identifier containing an apostrophe and then R1 in separate runs.

```python
print(reserve("O'Neil"))
```

## Check your work

Compare the first response and the following three numbers. Explain the trailing comma after the single argument. Keep the SQL text unchanged.

<details><summary>Compare with a model answer</summary><p>O'Neil gives 404 and preserves the seat. R1 gives 201 followed by 409, 409, 404. The comma creates a one-element tuple.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
