---
lang: en
id: git
slug: git
title: "Make your first Git commit"
goal: "Create a local repository and identify its first snapshot."
status: published
---

## Check your location

In the VS Code PowerShell terminal, check your Git version and whether your folder already belongs to a repository.

```powershell
git --version
git rev-parse --show-toplevel
```

Expect **not a git repository** from the second command. If you see a path, stop and choose a separate practice folder. If Git is missing, return to setup.

## Start a history

These local settings use a fictional author because author details become part of the history.

```powershell
git init -b main
git config --local user.name "Demo"
git config --local user.email "demo@example.invalid"
git add -- index.html
git diff --cached
```

Check that only your public example page is staged. Press q to exit a long comparison. If you see anything else, stop.

```powershell
git commit -m "First page"
git log -1 --oneline
```

## Check your work

The last line includes a short identifier and First page. The work is still local.

<details><summary>Need a hint?</summary><p>git status also shows files that were not staged.</p></details>

<details><summary>Show the solution</summary><p>The notes file can remain untracked. Use git ls-files to verify that Git tracks only index.html.</p></details>
