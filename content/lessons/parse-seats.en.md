---
lang: en
id: parse-seats
slug: parse-input
title: "Validate the text before conversion"
goal: "Reject decimals, exponent notation and empty values while allowing surrounding spaces."
status: published
check:
  prompt: "Which value passes this text rule?"
  answer: 2
  options:
    - ["The text 04","Two characters remain after trimming."]
    - ["The text 4e0","This notation includes a letter and more than one character."]
    - ["A space, 2 and a space","Trimming leaves one permitted digit."]
---

## Exercise

Replace the first count declaration in seats with the block below. Trim the text, require one digit and then convert the result. Add 04 to the input list. Compile and run again in the same folder.

```typescript
const text = raw.trim();
if (!/^[1-9]$/.test(text)) return { kind: "invalid" };
const count = Number(text);
```

## Check your work

Try 4e0, 04, 1.5 and a space on each side of 2. Reject the first three. If 04 passes, check that the pattern sees the trimmed text before conversion.

<details><summary>Compare with a model answer</summary><p>The anchors require a match across the entire trimmed string. A numeric check alone cannot distinguish every spelling of the same number.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger)
