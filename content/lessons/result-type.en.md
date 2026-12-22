---
lang: en
id: result-type
slug: narrow-results
title: "Handle each result type"
goal: "Read the remaining count only after ruling out other outcomes."
status: published
check:
  prompt: "Why can the last line use remaining?"
  answer: 0
  options:
    - ["Both other cases already returned.","Control flow narrows the possible result types."]
    - ["Every result has a remaining field.","The full and invalid cases lack this property."]
    - ["Zero means the value is absent.","Zero is a valid remaining count."]
---

## Exercise

Append this function to the file. Result distinguishes its cases using kind. Temporarily try reading r.remaining above the first condition and run the type check alone. Then restore the working order.

```typescript
function describe(r: Result): string {
  if (r.kind === "invalid") return "invalid";
  if (r.kind === "full") return "full";
  return "Left: " + r.remaining;
}
```

## Check your work

Run **tsc --strict --noEmit --target es2022 seats.ts**. The misplaced access should cause an error. Verify that the corrected version passes without a type assertion.

<details><summary>Compare with a model answer</summary><p>The two early returns leave only the successful case. That case has a remaining property even when its value is zero.</p></details>

[Reference · www.typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
