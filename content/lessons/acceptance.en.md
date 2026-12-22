---
lang: en
id: acceptance
slug: acceptance
title: "Test boundaries and error recovery"
goal: "Verify current feedback and navigation without a mouse."
status: published
check:
  prompt: "What do consecutive submissions test?"
  answer: 0
  options:
    - ["Whether each new message replaces the previous one","Reloading between tests can hide stale state."]
    - ["Whether Git history changes","The form modifies only the local view."]
    - ["Whether DNS has updated","This file runs locally."]
---

## Exercise

Fill in the table for 1, 4, 5, 9, 0, 04, 4e0, 1.5, empty input and a space on each side of 2. Try 5, empty, 4 in one tab using only keyboard controls.

Open the bookmark and activate Trail details. Check the target and visible focus. Repeat at a width of 320 CSS pixels. Mark untested cases as open.

## Check your work

Record the message after each submission. Check whether a previous error disappears. Can you reach the button without horizontal scrolling?

<details><summary>Compare with a model answer</summary><p>One, four and the padded two give Available. Five and nine give Full. All other listed inputs are Invalid. The sequence gives Full, Invalid and Available.</p></details>

[Reference · www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
