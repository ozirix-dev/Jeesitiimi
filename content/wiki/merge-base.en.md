---
id: merge-base
lang: en
title: Merge base
summary: A merge base is a best common ancestor that Git uses to compare changes on two branches.
status: published
level: intermediate
topics:
  - git-github
synonyms:
  - merge base
  - common ancestor
  - best common ancestor
related:
  - merge-conflict
  - commit
sources:
  - title: Git – git-merge-base documentation
    url: https://git-scm.com/docs/git-merge-base
  - title: Git – git-merge documentation
    url: https://git-scm.com/docs/git-merge
reviewedAt: 2027-01-01
---

## Short definition

A merge base is a commit in both branches’ histories with no descendant that
also belongs to both. Git uses it as a reference for comparing changes.

## In plain language

Imagine two people receive the same sheet of paper. Both add their own notes.
When the sheets are combined, someone must know what the original looked like.
Without it, nobody can tell who changed what. The merge base is that original
sheet.

## In more detail

`git merge-base main feature` prints one best common ancestor. If there are
several, `git merge-base --all main feature` lists them all. With a single
merge base, Git compares three versions:

| Version | Role |
| --- | --- |
| Merge base | What the file held before the changes |
| `HEAD` | What the target branch holds now |
| Other branch | What your branch holds now |

If the base is missing or wrong, Git cannot tell which side changed the spot.
That is why a messy history produces more conflicts than a clean one.

The merge base also measures how far apart the branches are. A large distance
raises the risk of conflict.

## A practical example

```bash
git merge-base main feature/calculator
# 4f2a9c1...

git log --oneline main..feature/calculator
# Lists only the commits that feature added relative to main
```

If the branch is already far behind, consider refreshing the base by merging
`main` into your branch before a large change.

## Common misconceptions

- **"The merge base is the latest commit."** The branch tips may differ. A later
  merge can move the base beyond the original branch point.
- **"The merge base is always main."** It is a commit, not a branch name. A
  branch name can point to a later commit.
- **"Several merge bases are a problem."** Git handles them, though ordinary work
  has one.

## Related concepts

The merge base connects directly to conflicts and to commits.

## Sources

- The Git `git-merge-base` documentation defines the command.
- The Git `git-merge` documentation describes three-way merging.
