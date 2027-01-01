---
id: redirect-loop
lang: en
title: Redirect loop
summary: A redirect loop appears when a redirect leads back to the same address, so the target page is never reached.
status: published
level: beginner
topics:
  - internet
synonyms:
  - redirect loop
  - infinite redirect
  - ERR_TOO_MANY_REDIRECTS
related:
  - redirect
  - http
  - deploy
sources:
  - title: MDN – Redirections in HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections
  - title: RFC 9110 – HTTP Semantics, redirection
    url: https://www.rfc-editor.org/rfc/rfc9110.html
reviewedAt: 2027-01-01
---

## Short definition

A redirect loop is a state where a redirect leads back to the same address or
cycles through the same addresses. The browser eventually gives up and shows an
error.

## In plain language

A redirect loop is like an answering machine telling you to call itself. Every
round ends at the same point.

## In more detail

Typical causes:

| Cause | Example |
| --- | --- |
| Wrong condition | `/*` redirects everything, including the target |
| Protocol | HTTP redirects to HTTPS while HTTPS redirects back to HTTP |
| Subdomain | `www` and the apex redirect to each other |
| Language version | `/en/` redirects to `/`, which redirects to `/en/` |
| Cache | An old rule and a new rule alternate |

Browsers usually stop after about 20 redirects and report
`ERR_TOO_MANY_REDIRECTS`. Server logs show how many requests arrived.

A loop can also appear only after release, when an environment-specific setting
differs from the preview. Test redirect rules in an environment that matches
production.

## A practical example

```bash
curl -sSI https://example.com | grep -i location
curl -sSI https://example.com/new | grep -i location
```

If the first answers `/new` and the second answers back to `/`, that is a loop.
The fix is removing one rule or narrowing the condition.

## Common misconceptions

- **"The browser is broken."** Usually the rule is wrong.
- **"The loop resolves by waiting."** It does not. The rule must change.
- **"The loop only shows in the browser."** It also shows in server logs as
  repeated requests.

## Related concepts

The redirect loop connects to redirects, HTTP and deployment.

## Sources

- MDN's redirect guide describes how a loop arises and how to resolve it.
- RFC 9110 defines redirect semantics.
