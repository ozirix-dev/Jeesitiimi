---
id: boundary-value
lang: en
title: Boundary value
summary: A boundary value is a value where behaviour changes. Testing both sides of the boundary often reveals the real defects.
status: published
level: intermediate
topics:
  - programming
synonyms:
  - boundary value
  - edge case
  - limit
related:
  - validation
  - regression
  - assertion
sources:
  - title: ISTQB – Glossary, boundary value analysis
    url: https://glossary.istqb.org/en_US/term/boundary-value-analysis
  - title: MDN – Number.MAX_SAFE_INTEGER
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER
reviewedAt: 2027-01-01
---

## Short definition

A boundary value is a value where the program's behaviour changes. Below it one
thing happens, above it another.

## In plain language

If a lift holds eight people, the boundary is eight. Testing seven, eight and nine
people usually finds the defect that a test with three people never reveals.

## In more detail

Common boundaries:

| Boundary | Example |
| --- | --- |
| Smallest allowed | 1 seat |
| Largest allowed | 8 seats |
| Empty | 0 characters |
| First and last | Array indices 0 and n-1 |
| Precision limit | Floating point precision |
| Time boundary | Midnight, time zone change |

Boundary testing is efficient because defects cluster where a condition changes.
`<=` and `<` are easily confused.

Data type limits are especially dangerous. Integer overflow or floating point
rounding can change a result silently.

## A practical example

```ts
function seats(count: number) {
  if (count < 1 || count > 8) throw Error("1-8");
  return count;
}
```

Test values: `0`, `1`, `8`, `9`, plus an unusual value such as `2.5`.

## Common misconceptions

- **"Testing a middle value is enough."** Boundaries are where things break.
- **"The boundary is always obvious."** Often it must be decided explicitly, such
  as whether both ends count.
- **"Decimals are not boundary values."** They can be, if the program assumes
  integers.

## Related concepts

The boundary value connects to validation, regressions and assertions.

## Sources

- NIST's glossary defines boundary value testing.
- MDN's page describes the safe integer range in JavaScript.
