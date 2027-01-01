---
id: invariant
lang: en
title: Invariant
summary: An invariant is a rule that must hold after every completed state change.
status: published
level: advanced
topics:
  - databases
  - programming
synonyms:
  - invariant
  - invariant condition
  - rule
related:
  - transaction
  - idempotence
  - assertion
sources:
  - title: PostgreSQL – Constraints
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
  - title: SQLite – Foreign Key Constraints
    url: https://www.sqlite.org/foreignkeys.html
reviewedAt: 2027-01-01
---

## Short definition

An invariant is a rule that must hold after every accepted state change. It need
not hold in the middle of a transaction.

## In plain language

In bookkeeping one rule applies: debits and credits are equal. During a single
entry the balance may briefly look wrong, but when the entry is complete the rule
must hold.

## In more detail

The rule can be enforced at several levels:

| Level | Example |
| --- | --- |
| Database constraint | `CHECK (seats_left >= 0)` |
| Foreign key | An order refers to an existing customer |
| Transaction | A multi-row change commits as one |
| Application | A business rule is checked before saving |

The rule should be written down. If it lives only inside one function, it breaks
as soon as another path writes to the same table.

Rules that cross row boundaries matter most. A database cannot prevent the joint
effect of two rows without a transaction or a dedicated constraint.

## A practical example

```sql
CREATE TABLE booking (
  id INTEGER PRIMARY KEY,
  seats INTEGER NOT NULL CHECK (seats >= 0)
);

BEGIN;
UPDATE booking SET seats = seats - 1 WHERE id = 1 AND seats > 0;
COMMIT;
```

The constraint prevents a negative value, and the `seats > 0` condition prevents
overbooking.

## Common misconceptions

- **"The rule is only documentation."** An unrecorded rule breaks unnoticed.
- **"Checking in the interface is enough."** An interface can be bypassed. The
  check belongs where the data changes.
- **"The database handles every rule."** Cross-row rules need a transaction or a
  dedicated structure.

## Related concepts

The invariant connects to the transaction, to idempotence and to assertions.

## Sources

- PostgreSQL's constraint documentation describes `CHECK` and foreign key
  constraints.
- SQLite's foreign key documentation describes referential integrity.
