---
lang: en
id: inventory-read
slug: scope
title: "Choose which files to inspect"
goal: "Include hidden files while restricting the scan to the top level."
status: published
check:
  prompt: "Why leave out Recurse?"
  answer: 0
  options:
    - ["Subfolder content is outside this contract.","Equal names in different subfolders would also need different keys."]
    - ["It would exclude hidden files.","Force controls hidden entries."]
    - ["It calculates digests automatically.","Listing files does not calculate content digests."]
---

## Exercise

Compare only the top level of two local practice folders you control. Assume they remain unchanged during a run. Inspect Read-Inventory. Why check for the folder first? Add Force to the listing at TODO 1 while retaining File and LiteralPath.

Create an empty subfolder inside candidate. Use the command below to check that it stays out of the list. Avoid system folders and linked directories.

```powershell
Get-ChildItem -LiteralPath ./candidate -File -Force
```

## Check your work

Try a nonexistent candidate path. Expect exit code 2. Distinguish that from a successfully read empty folder.

<details><summary>Compare with a model answer</summary><p>File restricts the listing to files. Force includes hidden entries and LiteralPath treats brackets literally. This example stops on file links.</p></details>

[Reference · learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem)
