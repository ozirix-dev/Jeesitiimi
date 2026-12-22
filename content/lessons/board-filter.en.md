---
lang: en
id: board-filter
slug: selection-order
title: "Select and sort departures"
goal: "Build a view without modifying the original dataset."
status: published
check:
  prompt: "What can go wrong when you sort the original array?"
  answer: 0
  options:
    - ["A second view may receive the changed source order.","Several consumers can share one array."]
    - ["Gate names change.","Sorting leaves individual values intact."]
    - ["The page address is cleared.","Array order does not control browser history."]
---

## Exercise

Update select at TODO 2. Each row contains a time, gate and trail name. Filter into a new array first. Sort the result by time and use the name to break ties. This dataset uses zero-padded times within one day and English trail names.

Create a new array even when showing all departures. Try B, C and all in that order.

```javascript
const byTime = (a, b) => a[0].localeCompare(b[0]) || a[2].localeCompare(b[2]);
```

## Check your work

Run checks now reports PASS although the interface is unfinished. Find the assertion that compares the source before and after the calls.

<details><summary>Compare with a model answer</summary><p>Filtering creates a separate array for sorting. Keep both 10:30 rows with Lake before Ridge. C returns an empty array.</p></details>
