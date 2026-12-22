---
lang: en
id: forms
slug: labels
title: "Connect a visible label to the field"
goal: "Make the purpose and limits of an input clear while someone types."
status: published
check:
  prompt: "Why is a placeholder alone a weak instruction?"
  answer: 1
  options:
    - ["It reserves a seat automatically.","A placeholder only displays a hint."]
    - ["It disappears as the user types.","The user may need the limits while correcting a value."]
    - ["It creates a second input.","The hint belongs to the existing control."]
---

## Exercise

Try explaining the unlabelled number field using only what you see on the page. Insert the label below directly before the input. Match for to the input id exactly.

Temporarily change only the label reference to seats2. Click the label in both versions, then restore the working reference.

```html
<label for="seats">Seats (1–4)</label>
```

## Check your work

The working label moves focus to the input. The limits remain visible after typing. Try 5. The range constraint alone does not submit a form or reserve a seat.

<details><summary>Compare with a model answer</summary><p>Give the field a persistent name and show the limits. Check that the identifier belongs to only one element.</p></details>
