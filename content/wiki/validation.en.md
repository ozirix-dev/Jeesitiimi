---
id: validation
lang: en
title: Validation
summary: Validation decides whether input meets the rules set for it and tells the user what went wrong.
status: published
level: beginner
topics:
  - programming
synonyms:
  - validation
  - input validation
  - constraint check
related:
  - label
  - invariant
  - boundary-value
sources:
  - title: OWASP – Input Validation Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
  - title: MDN – Constraint validation
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation
reviewedAt: 2027-01-01
---

## Short definition

Validation decides whether input is accepted. It checks both shape and meaning
and gives the user an understandable error message.

## In plain language

Validation is like a doorkeeper checking that the ticket has the right date and
the right name. The shape of the ticket is not enough if the date has passed.

## In more detail

The levels of validation:

| Level | Example | Note |
| --- | --- | --- |
| Browser | `required`, `type="email"` | Easy to bypass |
| Application | Field length and shape | Mandatory |
| Database | `NOT NULL`, `CHECK` | Final safeguard |
| Business | Seats remaining | Needs a transaction |

One key principle: validate what you are about to use. If the value reaches a SQL
query, it is bound as a parameter. If the value reaches a file path, it is
validated separately. Filtering characters does not replace correct handling.

The error message must state what went wrong and how to fix it. "Invalid input"
helps nobody.

## A practical example

```html
<label for="seats">Number of seats</label>
<input id="seats" name="seats" type="number" min="1" max="8" required
       aria-describedby="seats-help" />
<p id="seats-help">Choose 1 to 8 seats.</p>
```

The browser prevents some errors, but the server checks the same thing again. The
browser cannot be treated as a trust boundary.

## Common misconceptions

- **"Browser validation is enough."** It can be bypassed.
- **"Validation is the same as sanitisation."** Validation decides acceptance;
  sanitisation modifies the value. Neither alone prevents every problem.
- **"An error message can be technical."** The user must understand what to fix.

## Related concepts

Validation connects to labels, invariants and boundary values.

## Sources

- OWASP's cheat sheet describes the principles of input validation.
- MDN's guide describes browser constraint validation.
