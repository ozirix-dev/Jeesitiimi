---
lang: en
id: api-contract
slug: response-contract
title: "Define booking responses"
goal: "Distinguish a successful booking, a full trip and an unknown identifier."
status: published
check:
  prompt: "Why does the second R1 call return 409?"
  answer: 0
  options:
    - ["The trip exists but has no free seats.","The request conflicts with the current state."]
    - ["The identifier is missing.","That would give 404 here."]
    - ["The connection dropped.","The function makes no network request."]
---

## Exercise

Download booking.py into an empty folder. Read the last two lines. R1 has one seat and R2 is missing. Predict the three responses in order and the remaining seat count. Run the file in a terminal.

This Python function returns numbers representing HTTP statuses. The contract treats booking as resource creation. The exercise creates neither a network server nor a lasting booking register.

```bash
python booking.py
```

## Check your work

Write a next step for the user after each response. Run the program again and explain why the first call succeeds again.

<details><summary>Compare with a model answer</summary><p>201 confirms the booking, 409 suggests choosing another trip and 404 suggests checking the identifier. R1 has zero seats left. Each run creates a fresh in-memory database.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409)
