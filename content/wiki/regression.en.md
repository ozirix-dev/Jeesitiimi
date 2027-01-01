---
id: regression
lang: en
title: Regression
summary: A regression is when something that used to work stops working because of a change.
status: published
level: beginner
topics:
  - automation
synonyms:
  - regression
  - breakage
  - regressive defect
related:
  - check
  - assertion
  - baseline
sources:
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
  - title: ISTQB – Glossary, regression testing
    url: https://glossary.istqb.org/en_US/term/regression-testing
reviewedAt: 2027-01-01
---

## Short definition

A regression is when something that used to work no longer works after a change.
The change was meant as an improvement, but it broke something else.

## In plain language

You fix the kitchen tap and cut the water to the bathroom. The tap works, but
something else broke. That is why you check more than the part you fixed.

## In more detail

A regression appears when a change touches shared code, a contract or a default.
Typical places:

| Place | Example |
| --- | --- |
| Shared function | Another caller expected a different return value |
| Interface contract | A field name or type changed |
| Default value | An empty value is now read differently |
| Order | Things are processed in a different sequence |
| Dependency | A new library version behaves differently |

A regression test exists precisely so that a previously fixed defect does not
return. A good regression test is precise: it fails only when that specific thing
breaks.

## A practical example

```ts
// Previously fixed: an empty search result must not crash the page
assert.doesNotThrow(() => search(index, "zzz-ei-osumia"));
```

When someone later changes search, this test notices if an empty result becomes
unhandled again.

## Common misconceptions

- **"If the tests pass, nothing broke."** Only what is tested is covered.
- **"A regression means bad code."** It means an unexpected dependency that was
  never recorded.
- **"Old regression tests can be deleted."** They exist because the defect already
  happened once.

## Related concepts

A regression connects to checks, assertions and baselines.

## Sources

- Fowler's CI article describes the role of feedback and tests.
- The ISTQB glossary defines regression testing.
