---
lang: en
id: restore-audit
slug: integrity
title: "Verify booking IDs as well"
goal: "Detect a structurally sound database containing the wrong rows."
status: published
check:
  prompt: "Can integrity_check return ok when B is missing?"
  answer: 1
  options:
    - ["No, the check understands the journal.","SQLite has no knowledge of the external event log."]
    - ["Yes, the structure can still be sound.","Compare with the agreed records to catch a missing booking."]
    - ["Only when there are no rows.","The problem can occur with any number of rows."]
---

## Exercise

Read the PRAGMA query in audit. It checks database structure. At the second TODO, also require the ordered list ids(db) to match the expected list exactly.

Run the tests. Inspect test_wrong_rows. Both lists have the same length. Write down their actual and expected IDs.

```powershell
python restore.py --test
python restore.py
```

## Check your work

Incorrect rows should fail validation. Before replay is implemented, the complete drill should now stop at STOP final.

<details><summary>Compare with a model answer</summary><p>Use ok and ids(db) == expected. The sequence A, C, D differs from A, B, C. Both database structure and the business rule must pass.</p></details>

[Reference · www.sqlite.org](https://www.sqlite.org/pragma.html#pragma_integrity_check)
