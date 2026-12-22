---
lang: en
id: reflow
slug: reflow
title: "Check the page at double zoom"
goal: "Distinguish a narrow layout from a magnified view."
status: published
check:
  prompt: "What does border-box do here?"
  answer: 2
  options:
    - ["Changes the heading level","The document outline is unchanged."]
    - ["Sets browser zoom","The browser controls its own zoom."]
    - ["Includes padding and borders in the specified width","These no longer add extra width outside the limit."]
---

## Exercise

Add a second trail with a long name, its own identifier and a link. Add the rules below so the input inherits the surrounding font and its label moves to a separate line on small screens.

Record the window width and try 200% zoom in Brave. Follow the reading order and note any clipping.

```css
input { font: inherit; max-width: 100%; box-sizing: border-box; }
@media (max-width: 36rem) { label { display: block; } }
```

## Check your work

Also try normal zoom in a narrow window. Find both trails, fill in the field and return to the link. If the field overflows, inspect its padding and borders.

<details><summary>Compare with a model answer</summary><p>Record width and zoom separately. Restore your usual zoom setting afterwards.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using)
