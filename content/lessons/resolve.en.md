---
lang: en
id: resolve
slug: resolve
title: "Keep both decisions"
goal: "Write one valid route line and check it before completing the merge."
status: published
check:
  prompt: "Why is a clean marker check insufficient?"
  answer: 1
  options:
    - ["Git needs an internet connection","Every check so far is local."]
    - ["Valid formatting can still contain the wrong information","Compare the time and gate with both agreed decisions."]
    - ["The check makes a new commit","A diff command does not commit your work."]
---

## Solve on paper or in your browser

The organiser changed only the time. The guide changed only the gate. The file format requires one line. Compare these versions and write the result in the form **start=HH:MM | gate=X**.

```text
base    start=09:00 | gate=A
main    start=10:30 | gate=A
gate    start=09:00 | gate=B
```

## Apply the solution locally

For a browser-only attempt, check your answer against the model below. In the local exercise, verify that **git status --short** shows UU for route.txt. Open that file in your editor and replace the entire conflict block with one line. Remove all conflict markers from your exercise line and save.

```powershell
Get-Content route.txt
git diff --check
```

## Check your work

Look for the later time and the new gate. Fix any typos before continuing. [git diff --check](https://git-scm.com/docs/git-diff) can catch leftover conflict markers, but it does not know when your trip leaves.

<details><summary>Compare with a model answer</summary><p>The result is start=10:30 | gate=B. Main supplied the time and gate supplied the gate. Neither version alone meets both requirements.</p></details>
