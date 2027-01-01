---
id: branch
lang: en
title: Branch
summary: A branch is a separate line of work. It lets a change be prepared and reviewed before merging into the main branch.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - branch
  - feature branch
  - line of work
related:
  - commit
  - pull-request
  - head-branch
sources:
  - title: Git – git-branch documentation
    url: https://git-scm.com/docs/git-branch
  - title: Git – Branches in a Nutshell
    url: https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell
reviewedAt: 2027-01-01
---

## Short definition

A branch is a named pointer to a chain of commits. It enables several parallel
lines of work in one repository.

## In plain language

A branch is like a desk where you can try something. The main desk stays tidy, and
the experiment can be moved to the main desk or thrown away.

## In more detail

An important detail: a branch is only a pointer. It does not copy files. That is
why creating a branch is fast and cheap.

```bash
git switch -c fix/drive-guide
git switch main
```

Switching branches changes the files in the working tree. Uncommitted changes can
block the switch or travel with it.

A branch lifecycle:

| Stage | Task |
| --- | --- |
| Create | `git switch -c` |
| Work | Commits on the branch |
| Publish | `git push -u origin` |
| Merge | Pull request and merge |
| Delete | `git branch -d` |

The main branch is usually called `main` today, previously `master`. The name is a
convention, not a technical requirement.

## A practical example

```bash
git switch -c fix/drive-guide
# edit guide.md
git add guide.md
git commit -m "Clarify the drive check order"
git push -u origin fix/drive-guide
```

The branch now exists locally and on the remote, and a pull request can be opened
from it.

## Common misconceptions

- **"A branch copies the whole repo."** It is a pointer, not a copy.
- **"A branch is a backup."** It is a separate line of work in the same repo.
- **"The branch must be deleted immediately."** It can be deleted after merging,
  though keeping the name briefly helps if a revert is needed.

## Related concepts

The branch connects to the commit, the pull request and the head branch.

## Sources

- The Git `git-branch` documentation describes branch management.
- The Git book chapter describes branches and why they are cheap.
