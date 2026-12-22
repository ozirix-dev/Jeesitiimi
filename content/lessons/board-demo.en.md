---
lang: en
id: board-demo
slug: gate-d
title: "Introduce a new gate D"
goal: "Carry a changed requirement from navigation through filtering and acceptance."
status: published
check:
  prompt: "How does an empty D differ from an unknown gate?"
  answer: 2
  options:
    - ["Both always show everything.","That would hide a missing D in the parser."]
    - ["An unknown gate shows no rows.","The required fallback is all gates."]
    - ["D shows no rows, an unknown gate shows all trips.","A valid selection remains selected without results."]
---

## Independent assessment

The station opens gate D. First add tests for #gate=D and an empty D. Update the parser and navigation. Record the empty state. Then add a trip at 09:00 from D named Birch. Update expectations for D and all departures.

Deliver your modified file and tests. Try a 320-pixel viewport, keyboard navigation and browser history in both directions. The reference file covers gates A–C.

## Check your work

Verify five trips under all gates and one under D. Confirm that the old B link still works. State which assistive technologies remain untested.

<details><summary>Compare with a model answer</summary><p>Birch appears between Marsh and Pine. Combining D and B restores all five. Passing the original checks alone cannot prove the D requirement.</p></details>
