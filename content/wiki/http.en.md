---
id: http
lang: en
title: HTTP
summary: "HTTP defines how a browser and a server talk: what is requested, what is returned and what a status code means."
status: published
level: beginner
topics:
  - internet
synonyms:
  - http
  - hypertext transfer protocol
  - web protocol
related:
  - dns
  - health-check
  - port-mapping
sources:
  - title: RFC 9110 – HTTP Semantics
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - title: MDN – HTTP response status codes
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
reviewedAt: 2027-01-01
---

## Short definition

HTTP is the protocol that defines the meaning of a request and a response on the
web. It states what is requested, how the request is answered and what a status
code means.

## In plain language

HTTP is like an order form. The client writes what it wants. The server answers
either with goods or with a note explaining why none are coming. The status code
is the short explanation.

## In more detail

A request carries a method, a target and headers. The most common methods:

| Method | Meaning |
| --- | --- |
| `GET` | Fetch content |
| `POST` | Submit for processing |
| `PUT` | Replace the target |
| `PATCH` | Partially modify the target |
| `DELETE` | Remove the target |
| `HEAD` | Fetch headers only |

Status codes fall into classes:

| Class | Meaning |
| --- | --- |
| 2xx | Success |
| 3xx | Redirect |
| 4xx | Error in the request |
| 5xx | Error in the server |

HTTP is stateless: each request stands alone unless a session is maintained with
cookies or tokens. HTTPS is the same protocol over a TLS connection.

## A practical example

```bash
curl -I https://jeesitiimi.com
```

The first line of the response shows the status code, for example `HTTP/2 200`.
A `301` or `308` means the page redirects elsewhere. A `404` means the path does
not exist. A `500` means the server itself failed.

This separates the location of a fault quickly: DNS supplies the address, HTTP
reports what that address answered.

## Common misconceptions

- **"404 means the server is broken."** It means the requested path was not
  found. The server may be perfectly healthy.
- **"HTTP and HTTPS are different protocols."** HTTPS is HTTP over an encrypted
  connection.
- **"The status code explains everything."** The same code can arise for
  different reasons.

## Related concepts

HTTP connects to DNS, the health check and port mapping.

## Sources

- RFC 9110 defines HTTP semantics.
- MDN's status code page lists the codes and their meanings.
