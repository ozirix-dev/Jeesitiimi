---
lang: en
id: compare
slug: compare-changes
title: "Compare two versions"
goal: "Distinguish saving a file from committing a change."
status: published
check: {"prompt":"You edit the heading again after git add. What will a plain git commit record?","answer":2,"options":[["Every open tab","Git does not read editor tabs. Check the staged lines in your terminal."],["The heading most recently saved to disk","Saving a file does not update the staging area. Run git diff."],["The heading as it was when staged","Compare git diff --cached with git diff. Stage the file again only if you want to include the newer change."]]}
---

## Edit one line

Change Lähimetsä to Rantapolku in index.html. Save the file. Compare the changes and inspect the latest commit.

```powershell
git diff -- index.html
git log -1 --oneline
```

A minus marks the previous line and a plus the new one. History has not changed yet. Stage the file and check the proposed snapshot.

```powershell
git add -- index.html
git diff --cached
```

If this is the intended change, record it and compare the last two versions.

```powershell
git commit -m "Change destination"
git log -2 --oneline
git diff HEAD~1 HEAD -- index.html
```

## Check your work

The history shows two distinct identifiers. The comparison shows the destination change.

<details><summary>Need a hint?</summary><p>By default git diff shows changes you have not staged.</p></details>

<details><summary>Show the solution</summary><p>If the comparison is empty, check git status and git diff --cached. After committing, compare the two revisions. HEAD means the current version.</p></details>
