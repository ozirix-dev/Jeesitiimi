---
lang: en
id: reproduce
slug: reproduce
title: "Reproduce two independent defects"
goal: "Collect comparable observations before editing the file."
status: published
check:
  prompt: "Which observation demonstrates the bookmark defect?"
  answer: 1
  options:
    - ["The page does not scroll.","Short content can fit on screen."]
    - ["No element has the identifier route.","The target is missing even if everything is visible."]
    - ["The internal link works.","It uses another identifier."]
---

## Exercise

Open the local file in Brave. Append #route to the address. In the developer tools Elements panel, check whether a heading has that id. Follow the internal link and record the resulting fragment.

Try 4, 0 and an empty value. Press Check each time and record the message. Read the form handler. Separate the effect of numeric conversion from the comparison operator.

## Check your work

Repeat in a new tab. Capture the browser version, starting Git revision and shortest reproducible sequence. A short page may not scroll at all.

<details><summary>Compare with a model answer</summary><p>The heading id is path. The internal link works but route is missing. Four gives Full. Zero and empty input give Available because the empty string converts to zero.</p></details>
