---
lang: en
id: clean-data
slug: rejected-rows
title: "Account for rejected records"
goal: "Keep invalid counts visible independently of gate selection."
status: published
check:
  prompt: "Which information helps someone correct the source?"
  answer: 1
  options:
    - ["Only the sum of valid rows","It hides the rejected records."]
    - ["Record identifiers and original values","They show where to investigate and what was read."]
    - ["Only the number of records","A count cannot identify the affected trips."]
---

## Exercise

List every invalid count across all gates. Use the existing PowerShell rows or read the source again. Compare your rejection report with the Bash output.

Decide separately whether the planner can treat the totals as final while the exceptions remain unresolved.

```powershell
$rows = Import-Csv ./trips.csv
$rows | Where-Object { $_.seats -notmatch '^[1-9]$' } | Select-Object id,seats
```

```bash
awk -F, 'NR > 1 {sub(/\r$/, "", $3); if ($3 !~ /^[1-9]$/) print $1, $3}' trips.csv
```

## Check your work

Record the original values and identifiers. Explain why silently changing a question mark to zero could mislead the planner.

<details><summary>Compare with a model answer</summary><p>R3 has zero and R6 has a question mark. The valid subtotal can be labelled provisional while someone checks both records.</p></details>
