---
lang: en
id: restore-log
slug: timeline
title: "Build an incident timeline"
goal: "Distinguish when an error happened, when it was detected and when recovery ended."
status: published
check:
  prompt: "Which event marks the start of this incident?"
  answer: 0
  options:
    - ["The first incorrect change at 09:14.","A change affecting users is already known at that point."]
    - ["The alert at 09:16.","Detection came after the error."]
    - ["Verification ending at 09:22.","That marks the end of the drill."]
---

## Exercise

Download restore.py into an empty folder and read it. The program builds databases in memory and never opens your database files. Run both commands. Find the job number linking the bad import and alert.

Plot the last confirmed bookings, the write freeze and the end of verification to the nearest minute. Times are simulated and in UTC.

```powershell
python restore.py
python restore.py --test
```

## Check your work

Compare the READY message with EXPECTED. Three of the five initial tests fail. Which identifier is missing?

<details><summary>Compare with a model answer</summary><p>Import job 8 dropped booking B at 09:14. The alert followed two minutes later. Yet the program offers A, C, D for review. Record the impact before editing.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup)
