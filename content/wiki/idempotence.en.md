---
id: idempotence
lang: en
title: Idempotence
summary: Idempotence means repeating the same request no longer changes the final state after the first handling.
status: published
level: advanced
topics:
  - databases
  - programming
synonyms:
  - idempotence
  - idempotent
  - repeatable
related:
  - transaction
  - invariant
  - optimistic-concurrency
sources:
  - title: RFC 9110 – HTTP Semantics, idempotent methods
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - title: PostgreSQL – Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
reviewedAt: 2027-01-01
---

## Short definition

An idempotent operation produces the same final state even when it runs more than
once. The final state matters, not how many times the work happened.

## In plain language

A lift button is idempotent: press it once or five times and the lift still comes
once. A bank transfer is not: press "send 20 euros" five times and 100 euros
leaves the account.

## In more detail

In HTTP, `GET`, `PUT` and `DELETE` are idempotent by definition and `POST` is not.
That does not mean a server implements them correctly. It means the protocol
assumes so.

Practical techniques:

| Technique | How |
| --- | --- |
| Unique request id | The same id is handled only once |
| Natural key | `INSERT ... ON CONFLICT DO NOTHING` |
| State machine | A transition is allowed only from a given state |
| Version check | Update only with the expected version |

Idempotence is essential when the network can break mid-request. If the client
receives no answer, it retries. Without idempotence the retry can do the work
twice.

## A practical example

```sql
INSERT INTO orders (reference, customer, total)
VALUES ('T-2027-0001', 42, 20.00)
ON CONFLICT (reference) DO NOTHING;
```

The same statement can run ten times. One order is created.

Cancellation is best implemented as a state transition: it succeeds only when the
order is in state `confirmed`. A second cancellation changes nothing.

## Common misconceptions

- **"Idempotent means the same result."** It means the same final state. The
  response body may differ.
- **"POST is always safe to retry."** It is not. A retry can create a second
  order.
- **"The database handles idempotence."** Only when the key and constraint are
  defined.

## Related concepts

Idempotence connects to the transaction, the invariant and optimistic
concurrency.

## Sources

- RFC 9110 defines idempotent methods.
- PostgreSQL's transaction tutorial describes transactions and commits.
