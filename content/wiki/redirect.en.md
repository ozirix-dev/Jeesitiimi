---
id: redirect
lang: en
title: Redirect
summary: A redirect tells the browser that the requested address has moved and the content lives at another address.
status: published
level: beginner
topics:
  - internet
synonyms:
  - redirect
  - "301"
  - "308"
related:
  - redirect-loop
  - http
  - deploy
sources:
  - title: RFC 9110 – HTTP Semantics, redirection
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - title: MDN – Redirections in HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections
reviewedAt: 2027-01-01
---

## Short definition

A redirect is a server response telling the browser that the requested content
lives at another address. The browser makes a new request there.

## In plain language

A redirect is like a change-of-address notice. A letter sent to the old address is
forwarded to the new one, and the sender never needs to know.

## In more detail

The most common status codes:

| Code | Meaning | Cacheable |
| --- | --- | --- |
| 301 | Permanent move | The browser may remember |
| 302 | Temporary move | Must not be remembered permanently |
| 307 | Temporary, method preserved | Must not be remembered permanently |
| 308 | Permanent, method preserved | The browser may remember |

The difference between 301 and 307 is the method. Older browsers could turn a
`POST` into a `GET` on 301 and 302. 307 and 308 preserve the method.

Keep redirect chains short. Every step is another request, and a long chain slows
the page and complicates diagnosis.

## A practical example

```bash
curl -I https://example.com/old-page
# HTTP/2 301
# location: https://example.com/new-page
```

On Cloudflare Pages, redirects are defined in a `_redirects` file. Test the rule
before release, because a wrong rule can send the whole site into a loop.

## Common misconceptions

- **"301 and 302 are the same."** Permanence and caching differ.
- **"A redirect fixes old links forever."** Only while the target exists.
  Otherwise a new broken link appears.
- **"A chain is harmless."** Each step adds latency and a chance of error.

## Related concepts

The redirect connects to redirect loops, HTTP and deployment.

## Sources

- RFC 9110 defines redirect semantics.
- MDN's guide describes redirect types and their use.
