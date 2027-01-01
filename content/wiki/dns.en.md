---
id: dns
lang: en
title: DNS
summary: The domain name system turns a hostname into an IP address and tells the browser which server to contact.
status: published
level: beginner
topics:
  - internet
synonyms:
  - domain name system
  - nameserver
  - name resolution
related:
  - ttl
  - cname
  - http
guides: []
sources:
  - title: RFC 1034 – Domain names, concepts and facilities
    url: https://www.rfc-editor.org/rfc/rfc1034.html
  - title: MDN – DNS
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
reviewedAt: 2027-01-01
---

## Short definition

DNS, the Domain Name System, is a distributed naming system that connects a
hostname to the records that describe it. The most common question is simple:
which IP address does `jeesitiimi.com` point to right now?

## In plain language

People remember names, computers use numbers. DNS is the directory the browser
queries before it can load a page. If the directory returns the wrong number,
the page fails even when the server itself is healthy.

## In more detail

A lookup usually passes through three layers:

1. **Browser and operating system.** The browser checks its own cache. The
   operating system checks its cache and the local `hosts` file.
2. **Resolver.** Usually the resolver of your ISP, router or a public service.
   It performs a recursive query on your behalf.
3. **Authoritative nameservers.** The nameserver of the zone owner returns the
   final answer for an A, AAAA or CNAME record.

Every answer carries a time to live, or TTL. A cache may reuse the same answer
until it expires, which is why a change is not always visible immediately.

## A practical example

On Windows you can inspect the lookup in PowerShell:

```powershell
Resolve-DnsName jeesitiimi.com -Type A
```

On Linux and macOS the equivalent is `dig` or `nslookup`. Compare the result
with what the browser sees: if the name resolves but the page still fails, the
fault is probably not in DNS.

## Common misconceptions

- **"DNS only concerns the domain owner."** The query passes through the user's
  device, router and ISP. A stale cache or a local setting can cause a problem
  that nobody else sees.
- **"A DNS error always means a wrong record."** Often it is a broken
  connection, a block or an expired cache entry.
- **"A change is visible immediately."** The old TTL keeps the old answer alive.

## Related concepts

DNS becomes easier to reason about once you know TTL, CNAME and the role of
HTTP. DNS supplies the address; HTTP describes what is requested from it.

## Sources

- RFC 1034 defines the concepts and structure of the naming system.
- MDN's DNS page gives a short overview and the terminology in plain English.
