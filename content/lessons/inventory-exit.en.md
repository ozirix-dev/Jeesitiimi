---
lang: en
id: inventory-exit
slug: exit-code
title: "Make the report usable in automation"
goal: "Stop the next step on both differences and read errors."
status: published
check:
  prompt: "What happens if the program prints MATCH after differences and exits with zero?"
  answer: 1
  options:
    - ["The folders are deleted.","This tool only reads the folders."]
    - ["Automation may accept the wrong package.","The next command may rely solely on exit status."]
    - ["The code changes to one automatically.","Printing text does not assign the agreed status."]
---

## Exercise

Fix TODO 4. When diff contains rows, print them and exit with code 1 before MATCH. Keep 2 for errors and 0 for equivalent folders.

Run the three cases below. Capture each code immediately. Explain what downstream automation should do in each case.

```powershell
foreach ($target in 'baseline','candidate','missing') {
  pwsh -NoProfile -File ./audit.ps1 -Baseline baseline -Candidate $target
  $code = $LASTEXITCODE
  "$target -> $code"
}
```

## Check your work

Expect MATCH and 0, three differences and 1, then an error and 2. Only the first may proceed. Also try an empty reference folder.

<details><summary>Compare with a model answer</summary><p>An empty baseline means missing reference data in this project. Differences call for inspecting the package. Code 2 calls for investigating the input or read operation first.</p></details>
