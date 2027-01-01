---
id: assertion
lang: en
title: Assertion
summary: An assertion is a check that fails when the actual result breaks the expectation. It makes a test automatically assessable.
status: published
level: beginner
topics:
  - automation
synonyms:
  - assertion
  - expectation
  - check
related:
  - check
  - regression
  - exit-code
sources:
  - title: Node.js – assert module
    url: https://nodejs.org/api/assert.html
  - title: Python – unittest assertions
    url: https://docs.python.org/3/library/unittest.html
reviewedAt: 2027-01-01
---

## Short definition

An assertion states an expectation. If the actual result does not match, the test
fails and reports where.

## In plain language

An assertion is like a tape measure. It does not say whether a plank is good, but
it says whether the plank is exactly the length it should be.

## In more detail

```ts
assert.equal(pages.length, 402);
assert.match(title, /Jeesitiimi/);
assert.deepEqual(items, expected);
```

The assertion must be precise. `assert.ok(result)` only says the value is truthy.
It does not say which value was wrong.

A good test:

1. Arranges the starting state.
2. Performs the action.
3. Checks the result with an assertion.

Write the assertion message so the failure explains itself without reading the
test code.

## A practical example

```ts
import assert from "node:assert/strict";

const pages = catalog(siteContent);
assert.equal(
  pages.filter((p) => p.type === "wiki-concept").length,
  122,
  "Every published wiki concept must produce exactly one page",
);
```

When the count changes unexpectedly, the test stops the release and the message
explains why.

## Common misconceptions

- **"A test is done when it passes."** A test that cannot fail checks nothing.
- **"An assertion is the same as printing."** Printing does not stop the chain. An
  assertion does.
- **"The failure message is unnecessary."** It is the only thing you see the next
  day.

## Related concepts

The assertion connects to checks, regressions and exit codes.

## Sources

- Node.js `assert` documentation describes assertions and their messages.
- Python's `unittest` documentation describes assertion methods.
