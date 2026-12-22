---
lang: en
id: restore
slug: restore-trial
title: "Compare rollback and restore"
goal: "Distinguish cancelling pending work from restoring a committed change."
status: published
check:
  prompt: "How was the committed change reversed here?"
  answer: 1
  options:
    - ["Rollback was called after commit.","Rollback cancels pending work."]
    - ["The snapshot was copied back into the working database.","Its contents replaced the newer state."]
    - ["The snapshot was closed.","Closing the copy alone leaves the working database unchanged."]
---

## Exercise

Insert this trial before the final two prints in a fresh copy. The initial row is already committed. Take a snapshot before changing it and predict both SELECT results.

Run the full trial, then run again without snapshot.backup(db). Use only the exercise databases in memory.

```python
snapshot = sqlite3.connect(":memory:")
db.backup(snapshot)
db.execute("UPDATE trips SET free = 0 WHERE id = 'R1'")
db.rollback()
print(db.execute("SELECT free FROM trips").fetchone()[0])
print(reserve("R1"))
print(db.execute("SELECT free FROM trips").fetchone()[0])
snapshot.backup(db)
snapshot.close()
```

## Check your work

Compare the final three responses. State which point in time the restore returns to and which later change is lost.

<details><summary>Compare with a model answer</summary><p>Rollback undoes the uncommitted decrement, so the first query returns one. A committed booking leaves zero. Restoring the snapshot removes its effect, letting the first final call succeed again.</p></details>

[Reference · docs.python.org](https://docs.python.org/3/library/sqlite3.html)
