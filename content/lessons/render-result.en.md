---
lang: en
id: render-result
slug: show-result
title: "Connect the calculator to the page"
goal: "Read text from a field and display one current result."
status: published
check:
  prompt: "Why read field.value as text?"
  answer: 2
  options:
    - ["It forces every entry to be valid.","Strings can still violate the input contract."]
    - ["It prevents further edits.","The handler runs again whenever the value changes."]
    - ["It preserves the original spelling for validation.","The parser can still distinguish 04 from 4."]
---

## Exercise

Remove the trial print statements and test loop from your solution copy. Keep seats and describe. Append the TypeScript below. Save the HTML block as index.html in the same folder. Compile seats.ts using the first command in lesson one. Open the HTML file in Brave.

```typescript
const field = document.querySelector("input");
const result = document.querySelector("output");
if (field && result) {
  field.oninput = () => { result.textContent = describe(seats(field.value, 4)); };
}
```

```html
<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Seats</title>
<script defer src="seats.js"></script>
<label>Seats <input inputmode="numeric"></label>
<output></output></html>
```

## Check your work

Type 2 and then replace it with an invalid value. The earlier success message must disappear. If nothing changes, check the script name and compiler output.

<details><summary>Compare with a model answer</summary><p>The deferred script finds the field after parsing. Each input event replaces the output text using the current field value.</p></details>
