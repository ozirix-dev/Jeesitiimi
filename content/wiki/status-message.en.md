---
id: status-message
lang: en
title: Status message
summary: A status message reports what just happened without moving focus away from where the user was working.
status: published
level: intermediate
topics:
  - programming
synonyms:
  - status message
  - live region
  - announcement
related:
  - focus
  - label
sources:
  - title: W3C WAI-ARIA – aria-live
    url: https://www.w3.org/TR/wai-aria-1.2/#aria-live
  - title: W3C – Understanding SC 4.1.3 Status Messages
    url: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
reviewedAt: 2027-01-01
---

## Short definition

A status message reports a change, such as the number of search results or a
successful save. It must reach screen reader users without moving focus.

## In plain language

A status message is like a lift floor indicator. It tells you where you are
without requiring you to move. A sighted user sees the text; a screen reader reads
it at a suitable moment.

## In more detail

Key concepts:

| Concept | Meaning |
| --- | --- |
| `role="status"` | Polite announcement, does not interrupt |
| `role="alert"` | Urgent announcement, interrupts |
| `aria-live="polite"` | Same as status, without the role |
| `aria-atomic="true"` | The whole region is re-read |

The status region must exist on the page before the change. If the region is
added only when the change happens, some screen readers will not read it.

A status message does not replace moving focus when the user must act. For an
invalid form field, focus moves to the field and the error is described next to
it.

## A practical example

```html
<p role="status" id="count"></p>
<script>
  document.getElementById("count").textContent = "12 results";
</script>
```

When the text changes, the screen reader announces it without any navigation.

## Common misconceptions

- **"A status message covers every announcement."** An urgent error may need the
  `alert` role and a focus move.
- **"Visible text is always read automatically."** It is not, unless the region is
  live or focus moves to it.
- **"A status message can be empty."** An empty region announces nothing.

## Related concepts

The status message connects to focus and to labels.

## Sources

- WAI-ARIA defines live regions and their politeness levels.
- WCAG 2.2 guidance describes the status message requirement.
