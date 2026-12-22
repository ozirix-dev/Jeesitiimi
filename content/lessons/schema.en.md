---
lang: en
id: schema
slug: database-rules
title: "Exercise the database constraints"
goal: "Identify the rules that prevent duplicate keys, missing identifiers and negative counts."
status: published
check:
  prompt: "What prevents a value of −1 here?"
  answer: 1
  options:
    - ["INTEGER","A negative number can be an integer."]
    - ["CHECK(free >= 0)","The condition is evaluated during the write."]
    - ["PRIMARY KEY","The key identifies a trip."]
---

## Exercise

In a separate copy insert the example after the first commit call. Try ("R3", -1), ("R1", 2) and (None, 1) in turn. Start the file from scratch for each trial.

Read the table definition and predict which constraint will stop each insert. Allow the program to stop on the error.

```python
db.execute("INSERT INTO trips VALUES (?, ?)", ("R3", -1))
```

## Check your work

Check that each run reports IntegrityError for a different reason. Change the values to ("R3", 0) and find the added row in the output.

<details><summary>Compare with a model answer</summary><p>CHECK blocks a negative balance. The primary key prevents a repeated identifier and NOT NULL blocks a missing one. Zero seats is allowed.</p></details>
