---
lang: en
id: green-test
slug: fix-and-retest
title: "Fix the condition and challenge the tests"
goal: "Show that your tests detect a reintroduced defect."
status: published
check:
  prompt: "Why deliberately restore the bug in a copy?"
  answer: 2
  options:
    - ["To make the suite faster","The number of cases stays the same."]
    - ["To remove the original assertion","That assertion protects the boundary."]
    - ["To demonstrate that the test detects it","A passing test alone may miss the relevant change."]
---

## Exercise

Replace canJoin with the function below. Add the two new tests alongside the originals. Run **node --test release.test.mjs** again.

Temporarily change the final comparison back to strict less-than. Confirm the original test catches it, then restore the working condition.

```javascript
function canJoin(open, requested) {
  return Number.isInteger(open) && open >= 0 &&
    Number.isInteger(requested) && requested > 0 && requested <= open;
}
test("zero", () => assert.equal(canJoin(3, 0), false));
test("fraction", () => assert.equal(canJoin(3, 1.5), false));
```

## Check your work

Record all four outcomes and the test that failed after the deliberate change. Rerun after restoring the fix.

<details><summary>Compare with a model answer</summary><p>All four tests pass with the inclusive comparison and integer checks. Reintroducing the strict comparison breaks the last seat test.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger)
