---
lang: en
id: restore-demo
slug: assessment
title: "Lead a recovery drill"
goal: "Use evidence to decide whether to recommend reopening the service."
status: published
check:
  prompt: "What do you recommend when event 32 is missing?"
  answer: 1
  options:
    - ["Reopen because the structure is sound.","The content requirement still fails."]
    - ["Keep writes paused and investigate.","Confirmed booking D is absent from the recovery."]
    - ["Remove D from the expectation.","Changing the expectation would hide data loss."]
---

## Independent assessment

Make a new trial in a copy of the file. Omit event 32 from JOURNAL without changing the log or expectations. Predict the result and run the normal script. Record the reason for stopping. Restore the event and run both checks.

Write a short handover to the next on-call engineer. Include impact, time, known clean recovery point, both measurements and reopening conditions. Suggest one improvement to the import job.

```powershell
python restore.py
$LASTEXITCODE
python restore.py --test
```

## Check your work

The incomplete journal produces STOP final and exit code 1. The full journal restores four bookings and all five tests pass. Distinguish your recommendation from an actual reopening.

<details><summary>Compare with a model answer</summary><p>Job 8 dropped B. I restored backup A separately, replayed events 31 and 32 and checked all IDs. Downtime was eight minutes and no bookings were lost. I recommend reopening after peer review. Add a check for missing IDs before committing imports.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup)
