---
id: label
lang: en
title: Label
summary: A label gives a form control a name that both the user and assistive technology can understand.
status: published
level: beginner
topics:
  - programming
synonyms:
  - label
  - field name
  - control label
related:
  - focus
  - validation
  - status-message
sources:
  - title: MDN – label element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label
  - title: W3C – Understanding SC 1.3.1 Info and Relationships
    url: https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
reviewedAt: 2027-01-01
---

## Short definition

A label connects a form control to the text that describes it. It states what the
field is for.

## In plain language

A label is the "Name:" line on a form. Without it the user sees a box but does not
know what belongs in it.

## In more detail

Two ways to connect them:

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" />
```

```html
<label>
  Email
  <input name="email" type="email" />
</label>
```

The first form is more common because it keeps the text and the field separate for
layout.

The label must be visible. `aria-label` alone or a placeholder is not enough: a
placeholder disappears when typing and cannot be reviewed afterwards.

The label must describe the purpose, not the shape. "Email" is better than "Text
field 2".

## A practical example

```html
<label for="query">Search concepts</label>
<input id="query" type="search" name="q" />
```

Clicking the label moves focus into the field. That helps especially on a small
screen.

## Common misconceptions

- **"A placeholder is enough as a label."** It is not. It disappears and its
  contrast is often poor.
- **"A label is only visual."** It is also the programmatic connection between the
  text and the field.
- **"A label can live inside the field."** It can, but layout and more complex
  fields become harder.

## Related concepts

The label connects to focus, validation and status messages.

## Sources

- MDN's `label` page describes the element and its use.
- WCAG guidance describes the information and relationships requirement.
