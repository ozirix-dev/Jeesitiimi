---
lang: en
id: compare-tools
slug: duplicate-ids
title: "Catch an error hidden by a correct total"
goal: "Find a repeated identifier that leaves the sum unchanged."
status: published
check:
  prompt: "What catches the changed record?"
  answer: 2
  options:
    - ["Recalculating the sum","All seat counts stayed the same."]
    - ["Counting the lines","No line was added or removed."]
    - ["A uniqueness check on id","It detects an identifier appearing twice."]
---

## Exercise

Make a separate copy named copy.csv. Change R5 to R2 without changing its seat count. Repeat both calculations using the copy. Then run the duplicate checks below.

Use the same filename in all commands. Preserve the original for the assessment.

```powershell
Import-Csv ./copy.csv | Group-Object id -CaseSensitive | Where-Object Count -gt 1
```

```bash
awk -F, 'NR > 1 && ++seen[$1] == 2 {print $1}' copy.csv
```

## Check your work

Compare selected identifiers, totals and duplicate warnings with the original. Explain why agreement between two totals alone is weak evidence.

<details><summary>Compare with a model answer</summary><p>Both programs can still return five. The selected identifiers are now R2 and R2. The duplicate report points to R2.</p></details>
