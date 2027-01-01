---
id: transaction
lang: en
title: Transaction
summary: A database transaction groups several changes into one unit that is committed or rolled back together. No partial result remains.
status: published
level: intermediate
topics:
  - databases
synonyms:
  - transaction
  - atomic operation
  - commit unit
related:
  - invariant
  - idempotence
  - optimistic-concurrency
sources:
  - title: PostgreSQL – Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
  - title: SQLite – Transaction
    url: https://www.sqlite.org/lang_transaction.html
reviewedAt: 2027-01-01
---

## Short definition

A database transaction groups several changes into one unit. Either every change
is committed or none of them remains.

## In plain language

A transaction is like a transfer between two accounts. Money must not leave one
account without arriving in the other. If any step fails, the whole transfer is
undone.

## In more detail

```sql
BEGIN;
UPDATE account SET balance = balance - 20 WHERE id = 1;
UPDATE account SET balance = balance + 20 WHERE id = 2;
COMMIT;
```

If the second update fails, `ROLLBACK` restores the first.

Transaction properties are often described with ACID:

| Letter | Meaning |
| --- | --- |
| A | Atomicity: all or nothing |
| C | Consistency: rules hold |
| I | Isolation: concurrent transactions do not mix |
| D | Durability: committed data survives |

The isolation level affects what a concurrent reader sees. A higher level is safer
but can lock more.

A transaction does not replace application-level checks. If a business rule is
missing, a transaction commits a wrong result consistently.

## A practical example

```sql
BEGIN IMMEDIATE;
UPDATE booking SET seats = seats - 1
WHERE id = 7 AND seats > 0;
-- verify that exactly one row changed
COMMIT;
```

If zero rows changed, no seat was available. The transaction is then rolled back
and the user is not promised a seat that does not exist.

## Common misconceptions

- **"A transaction prevents every race."** Only those touching the same rows and
  checked inside the transaction.
- **"A long transaction is efficient."** It locks resources and slows others.
- **"Rollback also reverts external services."** It does not. Sending email or
  charging a card is a separate concern.

## Related concepts

The transaction connects to invariants, idempotence and optimistic concurrency.

## Sources

- PostgreSQL's transaction tutorial describes `BEGIN`, `COMMIT` and `ROLLBACK`.
- SQLite's transaction documentation describes transactions and locking states.
