---
lang: en
id: board-view
slug: status
title: "Update the list, selection and status"
goal: "Keep visible results consistent with feedback for assistive technology."
status: published
check:
  prompt: "Which test exposes stale rows?"
  answer: 2
  options:
    - ["Read the source once.","It does not demonstrate consecutive updates."]
    - ["Change the expected count.","That can hide the defect."]
    - ["Draw the same view twice and count the rows.","Appending doubles the list."]
---

## Exercise

Replace append at TODO 3 with replaceChildren, passing the individual items as arguments. Keep textContent for row text. Set aria-current to true on the selected gate link alone. Remove the attribute from other links.

Write the gate name and result count or No departures into the existing status region. For now reload each address separately. Keep focus on the link.

## Check your work

Confirm that #gate=C leaves the list empty with a useful message. Temporarily call render twice at the end of the script, then restore a single call.

<details><summary>Compare with a model answer</summary><p>replaceChildren(...items) clears previous rows too. Compare each link hash with the normalised selection. Keep the navigation available when the list is empty.</p></details>

[Reference · www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
