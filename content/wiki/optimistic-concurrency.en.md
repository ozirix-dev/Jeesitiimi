---
id: optimistic-concurrency
lang: en
title: Optimistic concurrency
summary: Optimistic concurrency accepts a write only when the data has not changed since it was read.
status: published
level: advanced
topics:
  - databases
  - programming
synonyms:
  - optimistic concurrency
  - optimistic locking
  - version check
related:
  - transaction
  - invariant
  - idempotence
sources:
  - title: PostgreSQL – Transaction Isolation
    url: https://www.postgresql.org/docs/current/transaction-iso.html
  - title: RFC 9110 – HTTP Semantics, conditional requests
    url: https://www.rfc-editor.org/rfc/rfc9110.html
reviewedAt: 2027-01-01
---

## Short definition

Optimistic concurrency assumes collisions are rare. A write is accepted only when
the data is still the version the reader saw.

## In plain language

Imagine reading a form and then filling it in. When you hand it back, the clerk
checks whether someone else changed the form in the meantime. If so, your version
is rejected and you must look at the new one.

## In more detail

The implementation relies on a version field:

```sql
UPDATE booking
SET state = 'confirmed', version = version + 1
WHERE id = 42 AND version = 7;
```

If zero rows were updated, someone else changed the row. The application reports
that and asks the user to reload the current version.

The alternative is pessimistic locking, where the row is locked immediately.
Optimistic concurrency suits services where reads are common and writes are rare.
It does not prevent every problem: two different rows can jointly break a
condition that must be checked inside a transaction.

One useful parallel: HTTP conditional requests (`If-Match`, ETag) apply the same
idea at the protocol level.

## A practical example

Two users open the same shift. The first saves at 10:00 and the version rises from
7 to 8. The second saves at 10:01 with version 7. The update matches no row and
the application says: "The shift changed elsewhere. Reload it."

Without the version check, the second save would have silently overwritten the
first.

## Common misconceptions

- **"The database prevents every collision."** It prevents only what it can see.
  An application-level condition can break through two different rows.
- **"Optimistic means unsafe."** The opposite: it is precise but requires the
  application to handle rejection.
- **"Updating without a version is simpler."** It is simpler to write and more
  dangerous to use.

## Related concepts

Optimistic concurrency connects to the transaction, the invariant and idempotence.

## Sources

- PostgreSQL's isolation documentation describes concurrency models.
- RFC 9110 describes conditional requests and ETag comparison.
