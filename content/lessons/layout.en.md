---
lang: en
id: layout
slug: fluid-layout
title: "Replace a fixed column with a fluid one"
goal: "Keep long trail names readable on both narrow and wide screens."
status: published
check:
  prompt: "Which change addresses the cause while preserving the content?"
  answer: 0
  options:
    - ["Limit the maximum width","The column can then shrink with the viewport."]
    - ["Hide horizontal overflow","This can leave part of the name unreachable."]
    - ["Remove the long name","The next long name would reproduce the issue."]
---

## Exercise

Narrow the window showing trail.html. Find the width at which reading requires sideways scrolling. Replace the fixed 720-pixel main rule with the one below.

Give a trail a long name without spaces. A wide column needs an upper bound and a narrow one needs room to wrap.

```css
main { max-width: 42rem; margin-inline: auto; overflow-wrap: anywhere; }
```

## Check your work

Try 320 and 1280 CSS pixels. On a wide screen the column stays centred. In a narrow window the entire name remains visible. Check child elements for fixed widths if the problem persists.

<details><summary>Compare with a model answer</summary><p>The block takes the available width up to its maximum. Automatic side margins centre it and overflow-wrap allows an unbroken word to wrap.</p></details>
