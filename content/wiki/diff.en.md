---
id: diff
lang: en
title: Diff
summary: A diff shows the difference between two versions line by line. A minus marks a removed line and a plus marks an added one.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - diff
  - change comparison
  - patch
related:
  - commit
  - staging-area
sources:
  - title: Git – git-diff documentation
    url: https://git-scm.com/docs/git-diff
  - title: Git – gitdiffcore documentation
    url: https://git-scm.com/docs/gitdiffcore
reviewedAt: 2027-01-01
---

## Short definition

A diff shows what changed between two versions. Git presents the difference line
by line and marks removed and added lines.

## In plain language

A diff is like holding two sheets of paper up to the light together. You see at
once which line disappeared, what replaced it and what stayed the same.

## In more detail

Forms of comparison:

| Command | Compares |
| --- | --- |
| `git diff` | Working tree and staging area |
| `git diff --cached` | Staging area and the latest commit |
| `git diff main...feature` | From the merge base to the branch tip |
| `git diff main..feature` | The two branch tips directly |

The three-dot form is usually more useful in review: it shows only what the
branch introduced, not later changes on the target branch.

Markers:

```diff
- Removed line
+ Added line
  Unchanged line
```

`git diff --check` looks for whitespace problems such as trailing spaces.

## A practical example

Before committing:

```bash
git diff            # what I changed but have not selected
git add guide.md
git diff --cached   # what I selected for the commit
```

The difference between the two commands reveals whether something unintended
slipped in.

## Common misconceptions

- **"A diff says whether the change is correct."** It only says what changed.
  Correctness must be assessed separately.
- **"Two and three dots mean the same."** They compare different things.
- **"An empty diff means nothing was done."** It can also mean the changes are
  already committed.

## Related concepts

The diff connects to the commit and to the staging area.

## Sources

- The Git `git-diff` documentation describes the forms of comparison.
- The Git `gitdiffcore` documentation describes how differences are produced.
