---
lang: en
id: guard
slug: last-seat
title: "Test the equality boundary"
goal: "Explain why a request matching the available count succeeds."
status: published
check:
  prompt: "Which case distinguishes the two operators?"
  answer: 1
  options:
    - ["One requested and none available","Both operators reject the request."]
    - ["One requested and one available","Equality changes the result of the comparison."]
    - ["One requested and two available","Both operators allow the request."]
---

## Exercise

Append these three calls. Predict the results first. Temporarily replace count > available with count >= available. Compile, compare with the previous run and restore the correct operator.

```typescript
console.log(seats("1", 0));
console.log(seats("1", 1));
console.log(seats("1", 2));
```

## Check your work

Only the equality case should change for these calls. If nothing changes, make sure you ran the freshly compiled file.

<details><summary>Compare with a model answer</summary><p>Requesting one seat gives full at zero, success with zero left at one, and success with one left at two.</p></details>
