---
lang: en
id: shift-ui
slug: confirmation
title: "Show the conflict and await confirmation"
goal: "Distinguish a passing API test from a working browser interaction."
status: published
check:
  prompt: "What proves the user confirmed the change?"
  answer: 1
  options:
    - ["The app immediately retries.","This could silently replace another decision."]
    - ["The next POST waits for another button press.","The user can review the conflict before writing again."]
    - ["The API test prints PASS.","It never invokes the browser’s payload function."]
---

## Exercise

Start the corrected server and repeat the two-tab exercise. B receives 409. Save again in B. Why does it still fail despite passing server tests?

Stop the service and fix TODO 3 in the CLIENT payload function. Send the version of the last displayed state instead of a constant zero. Preserve the user’s proposed team. Find where request refreshes the state even after a 409 response.

Restart. Switch B to English before either save. Complete the interaction using only the keyboard.

## Check your work

Record three POST responses. Pause after B’s initial conflict to check that no automatic retry occurs. Distinguish the current team from the proposed selection in the interface.

<details><summary>Compare with a model answer</summary><p>B displays Blue and version 1 while retaining Green as the proposal. A new button press sends version 1 and receives Green at version 2. Reload after a network error leaves the state uncertain.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
