---
lang: en
id: workspace
slug: working-directory
title: "Check the source in both shells"
goal: "Confirm you have the same file before comparing two programs."
status: published
check:
  prompt: "Why check the current folder first?"
  answer: 0
  options:
    - ["Relative paths depend on it.","A different folder may contain a different trips.csv."]
    - ["It converts the data to integers.","Changing directories does not transform fields."]
    - ["It validates every row.","The data still needs its own checks."]
---

## Exercise

Save **trips.csv** in an empty folder. Put a copy in your Linux practice folder too. Run the PowerShell block in the first environment and the Bash block in the second.

This dataset has one header and six records. Fields contain no quotes, embedded line breaks or commas. Do not assume the same format for an unknown CSV file.

```powershell
Get-Location
Get-Content ./trips.csv
```

```bash
pwd
cat ./trips.csv
```

## Check your work

Compare the header, row order and values. Identify the first and last records. If a command cannot find the file, check the directory and extension first.

<details><summary>Compare with a model answer</summary><p>The header is id,gate,seats. R1 is first and R6 is last. The question mark is part of the exercise.</p></details>
