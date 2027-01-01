---
id: snapshot
lang: en
title: Snapshot
summary: A snapshot is a copy of data at a particular moment. It enables recovery but does not by itself prove the copy is sound.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - snapshot
  - point-in-time copy
  - image
related:
  - baseline
  - rpo
  - rto
sources:
  - title: SQLite – Online Backup API
    url: https://www.sqlite.org/backup.html
  - title: AWS – Disaster recovery options in the cloud
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
reviewedAt: 2027-01-01
---

## Short definition

A snapshot is a copy of data or system state at a particular moment. It allows
the system to be restored to that moment.

## In plain language

A snapshot is like a photograph of a room before a move. The photo shows what
was in the room. It does not show whether something was already broken when the
photo was taken.

## In more detail

Snapshots exist at several levels:

| Level | Example |
| --- | --- |
| File | A copy of a single file |
| Database | A consistent copy during a transaction |
| Disk | A block-level snapshot |
| Whole system | Disk, settings and configuration |

One important difference: a snapshot records state but not necessarily
application consistency. If writes happen during the copy, the copy can contain
half a transaction. A database snapshot is therefore taken with the database's
own mechanism or with writes paused.

A snapshot is not a backup if it lives on the same disk as the original.

## A practical example

```bash
sqlite3 booking.db ".backup 'booking-2027-01-01.db'"
sqlite3 "booking-2027-01-01.db" "PRAGMA integrity_check;"
```

The second command verifies that the copy is sound. Without a check, the copy is
only an assumption.

## Common misconceptions

- **"A snapshot is a backup."** Only when the copy lives on another device and
  its restore has been tested does it work as a backup.
- **"A snapshot is always consistent."** It depends on how it was taken.
- **"An old snapshot is useless."** It can be the only evidence of what the state
  looked like before a problem.

## Related concepts

The snapshot connects to the baseline, the recovery point objective and the
recovery time objective.

## Sources

- SQLite's backup API describes taking a consistent copy.
- AWS's recovery guidance describes the role of snapshots in a recovery strategy.
