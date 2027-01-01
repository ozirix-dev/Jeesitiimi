---
id: html
lang: en
title: HTML
summary: "HTML describes a page's structure: which part is a heading, which is a paragraph and which is a link. Presentation comes from CSS."
status: published
level: beginner
topics:
  - programming
synonyms:
  - HTML
  - hypertext markup language
  - markup
related:
  - css
  - link-target
  - file-extension
sources:
  - title: "MDN – HTML: HyperText Markup Language"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML
  - title: WHATWG – HTML Living Standard
    url: https://html.spec.whatwg.org/multipage/
reviewedAt: 2027-01-01
---

## Short definition

HTML is a markup language that describes a web page's structure. It states which
parts are headings, paragraphs, links and form fields.

## In plain language

HTML is like a floor plan. It shows where a wall and a door are. It does not say
what colour the paint is; that is CSS's job.

## In more detail

```html
<article>
  <h1>External drive not showing</h1>
  <p>Start with the cable and the drive letter.</p>
  <a href="#check">Go to the check</a>
</article>
```

Important principles:

| Principle | Meaning |
| --- | --- |
| Semantics | The element describes purpose, not appearance |
| One `h1` | The page has a single main heading |
| Heading levels | `h2` and `h3` structure the content logically |
| Alternative text | Images carry `alt` text |
| Form labels | Every field has a name |

The browser builds an accessibility tree from the structure, and a screen reader
uses that tree. Wrong structure makes a page hard to use even when it looks good.

## A practical example

```html
<label for="search">Find a guide</label>
<input id="search" type="search" name="q" />
```

The label connects the text and the field. Without it a screen reader does not say
what belongs in the field.

## Common misconceptions

- **"HTML defines the appearance."** Appearance is CSS. HTML defines meaning.
- **"`div` fits everything."** A semantic element says more to both the browser
  and assistive technology.
- **"Heading level is a visual choice."** It is a structural choice. Visual size
  can be adjusted in CSS.

## Related concepts

HTML connects to CSS, link targets and file extensions.

## Sources

- MDN's HTML section describes the elements and practices.
- The WHATWG standard is the canonical HTML definition.
