---
lang: en
id: ledger-spec
slug: event-timeline
title: "Reconstruct the state after each event"
goal: "Track a three-seat trip through seven incoming messages."
status: published
check:
  prompt: "Why can the same b no longer succeed after cancellation?"
  answer: 2
  options:
    - ["Cancellation releases no seats.","It restores both seats held by a."]
    - ["Request b exceeds the entire capacity.","Two fits within the initial capacity of three."]
    - ["A valid earlier attempt already used the ID.","A new attempt requires a new identifier."]
---

## Exercise

Save **ledger.py** and read SAMPLE. Booking a requests two seats. The same message can arrive twice with different field order. A full trip does not queue requests. A fresh booking attempt requires a new identifier.

For every event record its identifier, decision, active bookings and free seats. Run the file with ordinary Python. Expect a failed assertion at the end. Save the output.

```bash
python ledger.py
```

## Check your work

Find the first point where the output differs from your prediction. Why is the final free count alone insufficient evidence?

<details><summary>Compare with a model answer</summary><p>The second a is a retry. Request b receives full. Cancellation c releases two seats. Repeating b is still a retry. Only e remains active and no seats are free.</p></details>
