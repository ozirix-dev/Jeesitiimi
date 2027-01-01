---
id: link-target
lang: en
title: Link target
summary: A link target is the address or page position a link opens. A working target is what keeps a guide usable.
status: published
level: beginner
topics:
  - internet
synonyms:
  - link target
  - destination
  - href
related:
  - fragment
  - redirect
  - html
sources:
  - title: MDN – a element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a
  - title: RFC 3986 – Uniform Resource Identifier
    url: https://www.rfc-editor.org/rfc/rfc3986.html
reviewedAt: 2027-01-01
---

## Short definition

A link target is the address or page position a link leads to. It can be a whole
page or an anchor inside a page.

## In plain language

The link target is the destination. The link itself is the route; the target is
where the route ends.

## In more detail

The target can be:

| Form | Example | Meaning |
| --- | --- | --- |
| Absolute | `https://jeesitiimi.com/glossary` | The full address |
| Relative | `/glossary` | Same site, from the root |
| Anchor | `#dns` | Same page, a specific position |
| External | `https://example.org` | Another site |

A relative address is usually better inside your own site: it works in preview and
in production.

The link text must state the target. "Read more" does not say where the link goes.
A screen reader can list links out of context, where a bare "read more" is useless.

For an external target opened in a new tab, add `rel="noreferrer noopener"`.

## A practical example

```html
<a href="/glossary#dns">DNS in the glossary</a>
```

The link opens the glossary page and jumps to the DNS entry. Both parts must be
verified: the page and the anchor.

## Common misconceptions

- **"A link works if it opens."** It can open at the wrong place.
- **"An anchor is a separate thing."** The anchor is part of the same target.
- **"The link text is free-form."** The text is part of accessibility.

## Related concepts

The link target connects to the URL fragment, redirects and HTML.

## Sources

- MDN's `a` element page describes links and their attributes.
- RFC 3986 defines relative and absolute addresses.
