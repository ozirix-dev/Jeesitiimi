---
lang: en
id: inventory-diff
slug: classify
title: "Classify differences in both directions"
goal: "Separate content changes from missing and extra files."
status: published
check:
  prompt: "What would one pass over Expected miss?"
  answer: 0
  options:
    - ["The new draft.txt file","Its name never appears in the reference."]
    - ["The missing notice.txt file","The first loop encounters its name."]
    - ["The changed map.txt file","Both indexes contain that key."]
---

## Exercise

Complete Compare-Inventory at TODO 3. Iterate over Expected.Keys first. If a key is absent from Actual, output MISSING and its name. If it exists but the digest differs, output CHANGED and its name.

Then iterate over Actual.Keys. Output EXTRA only for names absent from the reference. Separate the status and name with one space. Keep other messages out of the function’s output stream.

```powershell
pwsh -NoProfile -File ./audit.ps1 -SelfTest
pwsh -NoProfile -File ./audit.ps1 -Baseline baseline -Candidate candidate
```

## Check your work

SelfTest expects three sorted lines and zero lines for a comparison with itself. Also run a real folder comparison. The report can be right while the exit code remains wrong.

<details><summary>Compare with a model answer</summary><p>Use ContainsKey to distinguish absence from a changed value. Use elseif to avoid two statuses for one file. An empty result implies equality only after a successful read.</p></details>
