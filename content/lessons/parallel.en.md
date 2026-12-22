---
lang: en
id: parallel
slug: parallel-edits
title: "Make two parallel changes"
goal: "Edit one line on separate branches and verify that both changes share a starting point."
status: published
check:
  prompt: "The gate is A again after switching to main. What happened?"
  answer: 0
  options:
    - ["Your folder shows the selected branch","Inspect the saved change with git show gate:route.txt."]
    - ["The gate change was lost","The commit still exists on the gate branch."]
    - ["Git merged the branches for you","Switching branches does not merge their histories."]
---

## Check before writing

Run **git status -sb**. Continue only on a clean main branch in the practice repository from lesson one. Set-Content replaces the contents of the exercise file route.txt. Confirm the branch before each write.

## The guide’s change

```powershell
git switch -c gate
git status -sb
```

Once you see **gate**, change just the gate. Read the diff before committing.

```powershell
Set-Content -Encoding ascii route.txt 'start=09:00 | gate=B'
git diff -- route.txt
```

```powershell
git add -- route.txt
git commit -m "Move departure to gate B"
git switch main
git status -sb
Get-Content route.txt
```

## The organiser’s change

Check you are back on main and the gate is A again. Now change only the time.

```powershell
Set-Content -Encoding ascii route.txt 'start=10:30 | gate=A'
git diff -- route.txt
```

```powershell
git add -- route.txt
git commit -m "Delay departure to 10:30"
git log --graph --oneline --all --decorate
git merge-base main gate
```

## Check your work

Each branch has one new commit. Compare the start of the final long ID with the ID from lesson one. If the two changes follow each other in a straight line, check where the branches started before merging.

<details><summary>Compare with a model answer</summary><p>The common ancestor has 09:00 and gate A. Both commits change different facts on the same line.</p></details>
