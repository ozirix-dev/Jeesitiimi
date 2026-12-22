---
lang: en
id: keyboard
slug: keyboard-focus
title: "Trace the keyboard focus"
goal: "Keep track of your position when moving in either direction."
status: published
check:
  prompt: "Which action tests backward navigation?"
  answer: 2
  options:
    - ["Enter","This activates the link."]
    - ["Tab alone","This tests the forward direction."]
    - ["Shift + Tab","It returns to the previous focusable control."]
---

## Exercise

Press Tab to reach the link before editing. The starter hides its outline. Remove the a:focus rule and add the following rule inside style.

Move to the field, then return using Shift + Tab. Press Enter to activate the link. Observe both the outline and the destination.

```css
:focus-visible { outline: 3px solid #16479b; outline-offset: 4px; }
```

## Check your work

Check that each stop is visible without a mouse. If the outline is clipped, inspect the space around the element. Repeat with browser zoom enabled.

<details><summary>Compare with a model answer</summary><p>Links and inputs have built-in keyboard behaviour. A dark outline against a light background shows the current stop.</p></details>

[Reference · www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
