---
id: fragment
lang: en
title: URL fragment
summary: The fragment is the part of a URL after the hash. The browser does not send it to the server and uses it to jump within a page.
status: published
level: beginner
topics:
  - internet
synonyms:
  - fragment
  - anchor
  - hash
related:
  - link-target
  - redirect
sources:
  - title: RFC 3986 – Uniform Resource Identifier, fragment
    url: https://www.rfc-editor.org/rfc/rfc3986.html
  - title: MDN – URL fragment
    url: https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment
reviewedAt: 2027-01-01
---

## Short definition

The fragment is the part of a URL after the `#` character. The browser uses it to
move to a position inside the page.

## In plain language

A fragment is like a page number and a paragraph mark together. The book stays the
same, but the reader jumps straight to the right place.

## In more detail

In `https://jeesitiimi.com/glossary#dns`:

| Part | Value |
| --- | --- |
| Scheme | `https` |
| Host | `jeesitiimi.com` |
| Path | `/glossary` |
| Fragment | `dns` |

One important property: the browser does not send the fragment to the server. The
server sees only a request for `/glossary`. A fragment therefore cannot drive
server behaviour and does not appear in server logs.

If the page has an element with `id="dns"`, the browser scrolls to it. If no such
element exists, the browser does nothing.

Single-page applications also use the fragment to hold view state. That state
never reaches the server, but it does appear in browser history.

## A practical example

```html
<h2 id="dns">DNS</h2>
<a href="#dns">Jump to the DNS section</a>
```

The `#dns` link works without JavaScript. That matters for accessibility and for
keeping deep links stable.

## Common misconceptions

- **"The server sees the fragment."** It does not. It belongs to the browser.
- **"A fragment is a query parameter."** Query parameters follow `?` and are sent
  to the server.
- **"A wrong fragment causes an error."** Usually not. The browser simply does not
  scroll.

## Related concepts

The fragment connects to the link target and to redirects.

## Sources

- RFC 3986 defines the fragment as part of URI syntax.
- MDN's page describes how the browser uses the fragment.
