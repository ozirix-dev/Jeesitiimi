---
id: parameter
lang: en
title: Parameter
summary: A parameter is a value bound separately to a placeholder in a query. It separates command structure from data.
status: published
level: advanced
topics:
  - databases
  - security-privacy
synonyms:
  - parameter
  - bound value
  - placeholder
related:
  - transaction
  - validation
  - invariant
sources:
  - title: OWASP – SQL Injection Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
  - title: PostgreSQL – PREPARE
    url: https://www.postgresql.org/docs/current/sql-prepare.html
reviewedAt: 2027-01-01
---

## Short definition

A parameter is a value bound to a query placeholder at execution time. The query
structure stays the same and only the value changes.

## In plain language

A parameter is like a blank on a printed form. The form itself is printed, but a
different value is written into the blank each time. Writing does not change the
form's structure.

## In more detail

```ts
await db.query("SELECT * FROM orders WHERE customer = $1", [customerId]);
```

The alternative to avoid:

```ts
await db.query("SELECT * FROM orders WHERE customer = '" + customerId + "'");
```

The second form joins data into the command. If the value contains a quote and a
SQL statement, the meaning of the query changes. That is SQL injection.

Parameters also help performance: the database can reuse the same query plan.

One important limit: a parameter does not cover everything. A table or column name
usually cannot be bound as a parameter. Such choices must come from an allowlist.

## A practical example

```sql
PREPARE find_order (int) AS
  SELECT * FROM orders WHERE customer = $1;
EXECUTE find_order(42);
```

The same prepared query serves every customer id without rebuilding the command
as a string.

## Common misconceptions

- **"A parameter is just a nicer way to write it."** It is a security boundary.
- **"Parameterising is slower."** Usually the opposite, thanks to plan caching.
- **"A parameter prevents every attack."** It prevents injection, but not, for
  example, a missing authorisation check.

## Related concepts

The parameter connects to the transaction, validation and invariants.

## Sources

- OWASP's cheat sheet describes parameterisation and injection prevention.
- PostgreSQL's `PREPARE` documentation describes prepared queries.
