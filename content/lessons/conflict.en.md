---
lang: en
id: conflict
slug: conflict
title: "Investigate a merge conflict"
goal: "Identify the common ancestor and both contributors’ versions before editing the file."
status: published
check:
  prompt: "Where can you read the original line during this conflict?"
  answer: 2
  options:
    - ["git show :2:route.txt","Stage 2 already contains main’s new time."]
    - ["git show :3:route.txt","Stage 3 includes the new gate."]
    - ["git show :1:route.txt","Stage 1 is the common ancestor for this example."]
---

## Predict the outcome

Both branches changed the same line differently. Run **git status -sb**. Stop if you are off main or have unfinished work.

```powershell
git merge gate
```

In this exercise **CONFLICT** and a nonzero exit code are expected. Do not start another merge while this one is open. If Git reports success instead, inspect the branch history and file contents.

## Read the three versions

```powershell
git status --short
git ls-files -u
git show :1:route.txt
git show :2:route.txt
git show :3:route.txt
```

For this ordinary merge, stage 1 is the common ancestor, stage 2 is the current branch main and stage 3 is the incoming gate branch. Write down each time and gate. The markers in your working file can vary with Git settings.

## Check your work

Look for **UU route.txt** and three entries in the index. Wait to stage a resolution until you can explain each change.

## If you need to stop

If you started clean and have no work to preserve, **git merge --abort** attempts to restore the state before the merge. Verify the file and status. Restart this lesson from the top after aborting. See the [Git merge manual](https://git-scm.com/docs/git-merge) for recovery limits.

<details><summary>Compare with a model answer</summary><p>The base is 09:00 and A, main has 10:30 and A, and gate has 09:00 and B. Choosing either complete version would discard a decision.</p></details>
