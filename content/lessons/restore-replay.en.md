---
lang: en
id: restore-replay
slug: replay
title: "Replay a batch atomically"
goal: "Apply a retry only once and roll back a conflicting batch."
status: published
check:
  prompt: "What if 31 now refers to E?"
  answer: 0
  options:
    - ["Stop and roll back the batch.","A single event ID with different content is a conflict."]
    - ["Skip any repeated number.","That would hide the conflict."]
    - ["Insert both bookings.","One event must not have two meanings."]
---

## Exercise

Replace pass in replay. Create an empty dictionary before the loop and process the batch inside one `with db:` block. For a new event number, store its booking ID in the dictionary and insert the booking with a parameterised INSERT. Skip an identical pair. If a number reappears with a different booking, raise ValueError and let it leave the block.

Run the tests and check the state after a failure. The dictionary covers only this batch.

```powershell
python restore.py --test
```

## Check your work

Three normal event rows should create two bookings. A conflicting batch should leave only A and B.

<details><summary>Compare with a model answer</summary><p>Event 31 repeats unchanged. In test_conflict the same number refers to both C and E. The error also rolls back the first insert. Handling retries across runs would require persistent event IDs.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
