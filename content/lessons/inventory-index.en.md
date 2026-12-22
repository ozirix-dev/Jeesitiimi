---
lang: en
id: inventory-index
slug: contents
title: "Compare contents instead of lengths"
goal: "Distinguish equal-sized files using a content digest."
status: published
check:
  prompt: "Why is matching length insufficient?"
  answer: 2
  options:
    - ["Length always counts characters.","A file’s Length represents bytes."]
    - ["The paths are identical.","Their folder names distinguish the paths."]
    - ["Content can change without changing the byte count.","Lake and Hill demonstrate this."]
---

## Exercise

Run the commands for both map files. Compare lengths and Hash values. At TODO 2 replace Length with a call that reads the current item’s FullName and records its SHA256 digest.

Keep the filename as the key. Retain the case-sensitive index because the release destination may distinguish filenames by case.

```powershell
Get-Item ./baseline/map.txt, ./candidate/map.txt | Select-Object Name, Length
Get-FileHash -LiteralPath ./baseline/map.txt, ./candidate/map.txt -Algorithm SHA256
```

## Check your work

Avoid comparing paths or entire result objects as values. The identical keep.txt files have different paths. Explain why line endings can also cause differences.

<details><summary>Compare with a model answer</summary><p>Use (Get-FileHash -LiteralPath $item.FullName -Algorithm SHA256).Hash. This compares bytes. Establishing that the reference is approved remains a separate decision.</p></details>

[Reference · learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash)
