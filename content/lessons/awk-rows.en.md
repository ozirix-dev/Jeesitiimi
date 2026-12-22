---
lang: en
id: awk-rows
slug: awk-fields
title: "Reproduce the report using awk"
goal: "Explain how field positions correspond to named PowerShell properties."
status: published
check:
  prompt: "What breaks the simple field split?"
  answer: 0
  options:
    - ["A comma inside a quoted field","The separator alone does not interpret CSV quoting."]
    - ["An extra digit in the seat count","Validation rejects it without shifting columns."]
    - ["A different gate letter","That changes selection but preserves the field boundaries."]
---

## Exercise

Run this command in Bash in the data folder. The separator is a comma, NR is the record number and $2 is the second field. Skip the header and strip a possible Windows carriage return from the final field.

Keep the awk program in single quotes so Bash leaves field references intact.

```bash
awk -F, 'NR > 1 {
  sub(/\r$/, "", $3)
  if ($2 == "B" && $3 ~ /^[1-9]$/) {print $1; sum += $3}
} END {print sum + 0}' trips.csv
```

## Check your work

Expect R2, R5 and 5 on separate lines. If the total differs, inspect the delimiter and line endings before changing the filter.

<details><summary>Compare with a model answer</summary><p>The second field selects the gate and the third supplies the validated count. This simple separator works with the restricted exercise format.</p></details>

[Reference · man7.org](https://man7.org/linux/man-pages/man1/awk.1p.html)
