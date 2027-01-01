---
id: focus
lang: en
title: Focus
summary: Focus indicates which element the next keyboard action affects. A visible focus indicator is essential for keyboard use.
status: published
level: beginner
topics:
  - programming
synonyms:
  - focus
  - keyboard focus
  - focus indicator
related:
  - status-message
  - css
  - label
sources:
  - title: W3C – Understanding SC 2.4.7 Focus Visible
    url: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
  - title: MDN – :focus-visible
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
reviewedAt: 2027-01-01
---

## Short definition

Focus is the point on the page where keyboard and assistive technology actions
apply right now.

## In plain language

Focus is like a spotlight. Without the light you do not know which button you are
about to press. A sighted mouse user can ignore this; a keyboard user cannot.

## In more detail

Focus moves when:

| Action | Effect |
| --- | --- |
| `Tab` | Next focusable element |
| `Shift+Tab` | Previous |
| Click | Focus moves to the element if it is focusable |
| Script | `element.focus()` |

The focus order must follow the visual order. If CSS arranges elements differently
from the HTML, a keyboard user moves in the wrong logical order.

The indicator is handled in CSS. `:focus-visible` limits the highlight to
situations where the user is likely using a keyboard. The indicator must never be
removed entirely.

When content changes without a page load, focus must be handled deliberately:
either moved to the right place or left in place while a status message reports
the change.

## A practical example

```css
:focus-visible {
  outline: 3px solid #995000;
  outline-offset: 4px;
}
```

Try a page with the keyboard alone: press `Tab` and check that the target is
always visible.

## Common misconceptions

- **"Focus is the same as selected."** Selection is a different state. Focus
  indicates where the action goes.
- **"The outline can be removed because it looks bad."** That makes the page
  unusable for keyboard users.
- **"Mouse users do not matter."** The indicator also helps when focus moves
  programmatically.

## Related concepts

Focus connects to status messages, CSS and labels.

## Sources

- W3C's WCAG guidance describes the visible focus requirement.
- MDN's `:focus-visible` page describes using the selector.
