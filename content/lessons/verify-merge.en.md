---
lang: en
id: verify-merge
slug: verify-merge
title: "Verify the merge"
goal: "Check the exact line and prove that the history includes both branches."
status: published
check:
  prompt: "Why does the comparison with main show only a gate change?"
  answer: 0
  options:
    - ["The new time was already on main","The diff shows what changed relative to that version."]
    - ["The time was accidentally omitted","Check the final version by reading HEAD:route.txt."]
    - ["Git ignores numbers","Git compares numbers in text lines too."]
---

## Test before staging

Run this after resolving the conflict. It requires a single line and checks case as well as wording.

```powershell
$lines = @(Get-Content route.txt)
if ($lines.Count -ne 1 -or $lines[0] -cne 'start=10:30 | gate=B') { throw 'Check route.txt' }
```

If you get an error, return to the editor. Once the test passes, review what Git will record.

```powershell
git add -- route.txt
git diff --cached --check
git diff --cached -- route.txt
git status
```

The comparison starts from main so only the gate should change. If something is wrong, edit the file, repeat the checks and stage it again.

## Complete the merge

```powershell
git commit -m "Keep revised time and gate B"
git rev-list --parents -n 1 HEAD
git show HEAD^1:route.txt
git show HEAD^2:route.txt
git show HEAD:route.txt
git status -sb
```

## Check your work

The ID line has three entries. The first is the new commit and the other two are its parents. Verify each parent’s value and confirm the working tree is clean.

<details><summary>Compare with a model answer</summary><p>Parent one supplied 10:30 and parent two supplied B. The new commit contains both. If you see only one parent, investigate where the merge started.</p></details>
