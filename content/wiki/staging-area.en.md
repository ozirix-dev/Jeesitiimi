---
id: staging-area
lang: en
title: Staging area
summary: The staging area holds the content selected for the next commit. You can always inspect it before committing.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - staging area
  - index
  - staged changes
related:
  - commit
  - diff
sources:
  - title: Git – git-add documentation
    url: https://git-scm.com/docs/git-add
  - title: Git – Git Basics, recording changes
    url: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository
reviewedAt: 2027-01-01
---

## Short definition

The staging area is the intermediate state between the working tree and a
commit. It holds the changes selected for the next commit.

## In plain language

The staging area is like a shopping basket. Not everything in the shop goes home,
only what you put in the basket. The checkout is the commit.

## In more detail

Git has three states:

| State | Content |
| --- | --- |
| Working tree | Files as they are on disk |
| Staging area | Changes selected for the next commit |
| History | Completed commits |

Commands:

- `git add file` selects the whole file.
- `git add -p file` selects parts of a change, so one file can contribute to
  several commits.
- `git restore --staged file` removes the selection.
- `git diff --cached` shows the selected content.

The staging area lets one unit of work become several logical commits. It is one
of Git's most useful but least understood features.

## A practical example

```bash
git add -p guide.md
# Select only the changes that belong in this commit
git diff --cached
git commit -m "Fix heading level only"
```

The same file can still contain unfinished changes that wait for the next commit.

## Common misconceptions

- **"The staging area is an unnecessary step."** It enables a review before the
  commit.
- **"`git add` commits."** It only selects.
- **"The staging area and the working tree are the same."** They can differ, and
  that difference is the point.

## Related concepts

The staging area connects to the commit and to the diff.

## Sources

- The Git `git-add` documentation describes selection and partial staging.
- The Git book chapter describes the three states and the moves between them.
