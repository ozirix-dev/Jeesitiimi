---
lang: en
id: inventory-scope
slug: baseline
title: "Build a controlled release comparison"
goal: "Show how equal file counts and sizes can conceal an error."
status: published
check:
  prompt: "What determines the direction of comparison?"
  answer: 2
  options:
    - ["Which folder was opened first.","Opening order does not define requirements."]
    - ["Which path is shorter.","Path length cannot establish approval."]
    - ["Which folder is the approved reference.","Reversing the inputs swaps missing and extra."]
---

## Exercise

Save **audit.ps1** in a new empty folder and read it. Run the following commands in PowerShell 7 only there. They create two practice folders and new files. If the names are in use, start in a fresh folder.

Baseline is the approved reference and candidate is the proposed release. Preserve the reference. Run the test in a separate pwsh process so exit ends just that run.

```powershell
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Path baseline,candidate
foreach ($dir in 'baseline','candidate') {
  New-Item -ItemType File -Path "$dir/keep.txt" -Value 'OK'
}
New-Item -ItemType File -Path baseline/map.txt -Value 'Lake'
New-Item -ItemType File -Path candidate/map.txt -Value 'Hill'
New-Item -ItemType File -Path baseline/notice.txt -Value 'Meet at 09:00'
New-Item -ItemType File -Path candidate/draft.txt -Value 'Work in progress'
pwsh -NoProfile -File ./audit.ps1 -SelfTest
$LASTEXITCODE
```

## Check your work

Predict the differences before repairing the tool. The initial SelfTest reports Classification failed. Inspect $LASTEXITCODE immediately. Use an approved practice environment if local policy blocks scripts.

<details><summary>Compare with a model answer</summary><p>Lake and Hill in map.txt have equal length. Notice is missing, draft is extra and keep is unchanged. Each folder contains three files.</p></details>
