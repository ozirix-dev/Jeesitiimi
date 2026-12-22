---
lang: en
id: board-brief
slug: brief
title: "Define acceptance tests for the board"
goal: "Turn a traveller’s need into a reproducible task."
status: published
check:
  prompt: "Which test complements clicking a gate link?"
  answer: 2
  options:
    - ["Increase the text size.","This tests legibility separately from initial state."]
    - ["Change the heading colour.","Colour does not control URL parsing."]
    - ["Open the B address directly in a new tab.","This checks the initial state without a previous selection."]
---

## Exercise

A traveller receives a direct link to gate B and wants to return to it after checking gate C. Save **departures.html** in a new folder. Work on a copy in Brave. Append #gate=B to its address and reload.

Follow the links and press Run checks. Capture the address, visible routes, selected gate and first failed check. Keep the failure visible until you can explain it.

## Check your work

Before editing, make a table for all gates, A, B and C. Predict names and order. Specify a message for a gate with no departures.

<details><summary>Compare with a model answer</summary><p>B should show Marsh at 08:45 and Lake at 10:30. The starter shows all four. The first automated failure concerns C because the parser always returns all.</p></details>
