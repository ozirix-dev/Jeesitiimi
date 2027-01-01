---
id: cname
lang: en
title: CNAME
summary: A CNAME record states that one name is an alias for another name.
status: published
level: beginner
topics:
  - internet
synonyms:
  - alias record
  - canonical name
  - alias
related:
  - dns
  - ttl
sources:
  - title: RFC 1034 – Domain names, concepts and facilities
    url: https://www.rfc-editor.org/rfc/rfc1034.html
  - title: Cloudflare – DNS record types
    url: https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/
reviewedAt: 2027-01-01
---

## Short definition

CNAME, or Canonical Name, is a DNS record that says one name is an alias for
another name. The requester receives the target name and continues the lookup
there.

## In plain language

A CNAME works like mail forwarding. A letter addressed to the old address is
sent on to the new one. The recipient is the same; only the name differs.

## In more detail

When `www.example.com` is queried and the record is a CNAME, the answer does
not contain an IP address but a target name such as `example.com`. The resolver
issues a new query for the target and returns the final address.

The restrictions matter:

- A name cannot hold a CNAME record together with any other record type, apart
  from DNSSEC records.
- The zone apex (`example.com`) normally cannot carry a CNAME because the apex
  needs records such as NS and SOA. Providers offer ALIAS, ANAME or a similar
  mechanism for this case.
- Every level of the chain has its own TTL, so a chain can slow the answer down.

## A practical example

A typical setup:

| Name | Type | Value |
| --- | --- | --- |
| `www` | CNAME | `jeesitiimi.com` |
| `jeesitiimi.com` | A | `203.0.113.10` |

Now `www` follows the apex address automatically. If the apex address changes,
only one record needs editing.

## Common misconceptions

- **"CNAME and an A record are alternatives on the same line."** They are
  different record types with different meaning. A CNAME points to a name; an A
  record points to an address.
- **"A CNAME works anywhere."** At the zone apex it usually breaks other
  records.
- **"A CNAME speeds things up."** The opposite: each level costs its own query.

## Related concepts

CNAME builds on DNS and shares its TTL behaviour.

## Sources

- RFC 1034 defines the CNAME record and the concept of an alias.
- Cloudflare's record type documentation shows how a CNAME is configured in
  practice.
