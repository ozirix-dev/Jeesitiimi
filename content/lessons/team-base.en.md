---
lang: en
id: team-base
slug: baseline
title: "Create a shared starting point"
goal: "Build an isolated local repository and verify its starting state before anyone branches."
status: published
check:
  prompt: "Why run git rev-parse --show-toplevel before initialising Git?"
  answer: 1
  options:
    - ["Git needs an update every time","The version check shows whether Git is available."]
    - ["The folder might be in another repository","Even an empty subfolder can be inside an existing project."]
    - ["GitHub requires the check","No GitHub account or connection is involved here."]
---

## Agree on the task

A trip schedule fits on one line. The organiser moves departure to 10:30. The guide moves the group to gate B. Both decisions stand. You need to keep both changes and explain where they came from.

## Isolate your work

Use File Explorer to create a new empty local folder called **retki-tiimi**. Open PowerShell in that folder. Stay there throughout the course.

```powershell
Get-Location
Get-ChildItem -Force
git --version
git rev-parse --show-toplevel
```

Continue only if the folder is empty, Git is available and the last command reports **not a git repository**. A path means you are already in a repository. Choose another location. Use the [Git for Windows installer](https://git-scm.com/install/windows) if needed and permitted. Reopen PowerShell after installation.

## Record the original line

The following commands create a practice file and configure an identity for this repository only. Stop if a command fails.

```powershell
git init -b main
git config --local user.name "Trail Demo"
git config --local user.email "trail@example.invalid"
Set-Content -Encoding ascii route.txt 'start=09:00 | gate=A'
git add -- route.txt
git diff --cached
```

Commit only if the staged change shows the single new route line.

```powershell
git commit -m "Record original route"
git status -sb
git remote -v
git show HEAD:route.txt
```

## Check your work

You should see a clean main branch, no remotes and a line containing 09:00 and A. If your installation prevents a commit, investigate before continuing. Leave system-wide settings unchanged.

<details><summary>Compare with a model answer</summary><p>Expect one commit and one tracked file. Note the ID shown by git log -1 --oneline. Both branches will start there.</p></details>
