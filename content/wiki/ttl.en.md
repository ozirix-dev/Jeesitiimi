---
id: ttl
lang: en
title: TTL
summary: TTL, or time to live, is the number of seconds a cache may reuse the same DNS answer.
status: published
level: beginner
topics:
  - internet
synonyms:
  - time to live
  - cache lifetime
  - expiry
related:
  - dns
  - cname
sources:
  - title: RFC 1034 – Domain names, concepts and facilities
    url: https://www.rfc-editor.org/rfc/rfc1034.html
  - title: Cloudflare – DNS TTL
    url: https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/
reviewedAt: 2027-01-01
---

## Short definition

TTL is the lifetime of a DNS answer in seconds. It tells the requester how long
the same answer may be reused before asking again.

## In plain language

TTL is like the date on a milk carton. While the date is valid, the shop does
not have to ask the producer whether the product is fresh. A short TTL means
fresher information and more queries. A long TTL means less traffic and slower
propagation of changes.

## In more detail

When a nameserver answers, it attaches a TTL value. The resolver stores the
answer in its cache and counts down the remaining time. When the time runs out,
the next query goes back to the authoritative nameserver.

Common values:

| Value | Meaning |
| --- | --- |
| 300 s | Five minutes. Good for testing a change. |
| 3600 s | One hour. A common default in many services. |
| 86400 s | One day. Fewer queries, slower changes. |

Before a planned migration, teams often lower the TTL temporarily. The old
answer then expires quickly, and the value can be raised again afterwards.

## A practical example

If a shop's address moves to a new server while the TTL is 86400, some users
will still reach the old server a day later. With a TTL of 300, the transition
is over in about five minutes. Plan this before the move, not during it.

## Common misconceptions

- **"TTL is response time."** TTL does not measure speed; it measures cache
  validity.
- **"A TTL of zero guarantees instant change."** Some intermediaries enforce a
  minimum, and the browser's own cache can still delay a change.
- **"A short TTL is always better."** Every expiry produces a new query. An
  unnecessarily small value adds load.

## Related concepts

TTL connects directly to DNS and to CNAME records. In a CNAME chain every level
has its own TTL, and the slowest one sets the total delay.

## Sources

- RFC 1034 describes the principle of caching and the validity period.
- Cloudflare's DNS documentation explains TTL values and how to set them in the
  dashboard.
