---
lang: en
id: restore-snapshot
slug: snapshot
title: "Choose a clean recovery point"
goal: "Use event times to select a source and open a separate recovery database."
status: published
check:
  prompt: "Why reject the more recent backup?"
  answer: 2
  options:
    - ["It has too many rows.","The count alone cannot identify the right data."]
    - ["SQLite only accepts the oldest backup.","The incident time determines the choice."]
    - ["It includes the bad import.","Its timestamp comes after the damage."]
---

## Exercise

Compare backups A and B against the timeline. Backup names and booking IDs are separate things. Select the latest pre-incident backup and fix the first TODO in drill. Trace which database connection is the source and which is the target.

Run the script again and record the IDs on the snapshot line. Leave SNAPSHOTS and the expected values intact.

## Check your work

Verify the missing booking is present. List later bookings that are still absent. Withhold approval for now.

<details><summary>Compare with a model answer</summary><p>Backup A from 09:10 contains bookings A and B. Backup B was taken after the error. The call source.backup(target) reads the source and populates a separate target. C and D await replay.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup)
