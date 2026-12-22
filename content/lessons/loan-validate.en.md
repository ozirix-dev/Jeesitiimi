---
lang: en
id: loan-validate
slug: loan-contract
title: "Require both quantities"
goal: "Distinguish invalid requests from valid requests that exceed stock."
status: published
check:
  prompt: "Which request is valid but unavailable in the initial stock?"
  answer: 1
  options:
    - ["Zero tents and one lamp","Each quantity must be at least one."]
    - ["Two tents and two lamps","Both values meet the limits but only one lamp is available."]
    - ["Four tents and one lamp","This exceeds the request limit."]
---

## Exercise

Inspect TODO 1 in change. Require exactly tent and lamp. Each quantity must be an integer from 1 through 3. Check both before the first UPDATE. Require the exact int type to exclude Booleans.

Add these cases immediately after the initial assignment in verify. Run **python loans.py --test** without optimisation. Record the first new failed assertion and predict the balances at that point.

```python
for bad in [{"tent": "2", "lamp": 1}, {"tent": 1}, {"tent": 1, "lamp": 1, "extra": 0}]:
    assert call(bad) == (400, initial, "bad")
```

## Check your work

An invalid record should return 400 and bad. Two lamps is valid input and now reaches the stock check. Why is Partial write progress? Identify the three values the test compares.

<details><summary>Compare with a model answer</summary><p>The previous validation accepted four. Correcting the upper bound exposes the next fault. The test expects status 409, three tents, one lamp and zero loans.</p></details>
