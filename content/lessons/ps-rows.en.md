---
lang: en
id: ps-rows
slug: powershell-objects
title: "Filter records with PowerShell"
goal: "Select valid gate B rows and add their seat counts."
status: published
check:
  prompt: "What should be converted to an integer?"
  answer: 1
  options:
    - ["Every value before filtering","The invalid field can interrupt conversion."]
    - ["Only a value that passed validation","This keeps the question mark out of arithmetic."]
    - ["The gate letter","The gate is a category."]
---

## Exercise

Accept exactly one digit from 1 to 9 for this report. Flag zero and the question mark for review. Read the rows as objects. Filter by gate, then by the seats field. Convert the accepted strings to integers only after validation.

```powershell
$rows = Import-Csv ./trips.csv
$ok = @($rows | Where-Object { $_.gate -ceq 'B' -and $_.seats -match '^[1-9]$' })
$ok.id
($ok | ForEach-Object { [int]$_.seats } | Measure-Object -Sum).Sum
```

## Check your work

Record the selected identifiers as well as the sum. Change B to lowercase temporarily to test case sensitivity, then restore it.

<details><summary>Compare with a model answer</summary><p>R2 contributes three seats and R5 contributes two. The sum is five. The case-sensitive comparison rejects a lowercase b here.</p></details>

[Reference · learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/import-csv)
