---
lang: en
id: board-history
slug: history
title: "Restore state through browser history"
goal: "Handle the first load and later address changes consistently."
status: published
check:
  prompt: "Why keep the initial render call?"
  answer: 1
  options:
    - ["It replaces the browser history.","Rendering need not write the address."]
    - ["A direct visit needs results immediately.","A change listener alone does not draw the initial view."]
    - ["It permanently sorts the source.","Selection should preserve the original."]
---

## Exercise

At TODO 4 connect hashchange to render. Keep the initial render call after the listener. Avoid a second variable tracking the chosen gate.

Open B directly, then use Tab and Enter to visit C. Go back with Alt + Left and forward with Alt + Right. Check the address, rows and status at each step.

```javascript
window.addEventListener("hashchange", render);
render();
```

## Check your work

Going back should show B’s two trips once each. Forward returns to empty C. Reload again. Note any disagreement between the browser state and the page.

<details><summary>Compare with a model answer</summary><p>Let the links change the fragment normally. The same render function reads the current address. Its initial call handles a direct visit.</p></details>
