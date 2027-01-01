---
id: css
lang: en
title: CSS
summary: "CSS defines how a page looks: text size, colours, spacing and how content adapts to different screen sizes."
status: published
level: beginner
topics:
  - programming
synonyms:
  - CSS
  - cascading style sheets
  - styles
related:
  - focus
  - html
sources:
  - title: "MDN – CSS: Cascading Style Sheets"
    url: https://developer.mozilla.org/en-US/docs/Web/CSS
  - title: W3C – CSS Snapshot
    url: https://www.w3.org/TR/CSS/
reviewedAt: 2027-01-01
---

## Short definition

CSS is the language that defines a web page's presentation. It states how the
HTML structure is displayed.

## In plain language

HTML is content and structure. CSS is appearance. The same text can look different
on different devices because CSS can adapt to screen size.

## In more detail

CSS is built from rules:

```css
a:focus-visible {
  outline: 3px solid #995000;
  outline-offset: 4px;
}
```

A rule consists of a selector and declarations. Important concepts:

| Concept | Meaning |
| --- | --- |
| Cascade | Several rules can apply to the same element |
| Specificity | A more precise selector wins over a general one |
| Inheritance | Some properties pass to child elements |
| Box model | Content, padding, border and margin |
| Media query | Rules for a particular viewport size |

CSS is not a programming language in the same sense as JavaScript, though it can
now calculate and react to state.

## A practical example

```css
.wrap {
  width: min(1160px, 89%);
  margin-inline: auto;
}
@media (max-width: 680px) {
  .wrap {
    width: 94%;
  }
}
```

The same content works on a wide desktop and a narrow phone without a separate
page.

## Common misconceptions

- **"CSS is only decoration."** It affects readability and accessibility. A
  visible focus indicator, for example, is CSS work.
- **"One layout suits everyone."** Screen sizes and usage patterns differ.
- **"CSS needs no testing."** Broken layout can make a page unusable.

## Related concepts

CSS connects to focus and to HTML.

## Sources

- MDN's CSS section describes the language and its features.
- The W3C CSS Snapshot collects the current specifications.
