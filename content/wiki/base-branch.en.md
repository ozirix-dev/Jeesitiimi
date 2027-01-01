---
id: base-branch
lang: en
title: Base branch
summary: The base branch is the branch a pull request proposes to change.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - base branch
  - target branch
  - destination
related:
  - head-branch
  - pull-request
  - merge-base
sources:
  - title: GitHub – About branches
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
  - title: GitHub – About pull requests
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
reviewedAt: 2027-01-01
---

## Short definition

The base branch is the receiving branch. A pull request proposes that the changes
from the head branch be merged into it.

## In plain language

If the head branch is a proposal and the pull request is an offer, the base branch
is who the offer is made to. Usually that is `main`.

## In more detail

A pull request always involves two branches:

| Role | Meaning |
| --- | --- |
| Base branch | Receives the changes |
| Head branch | Contains the proposed changes |

The base branch shapes the comparison. The diff runs from the merge base to the
current state of the base branch and the tip of the head branch.

Changes on the base branch can alter the situation during review. If the base
moves on, the pull request can become conflicting without anything changing in the
head branch.

Choosing the base is also a practical decision: the wrong base means the change
lands in the wrong place or never merges at all.

## A practical example

```bash
gh pr create --base main --head fix/drive-guide --title "..."
```

`--base main` states that the changes are meant for `main`.

## Common misconceptions

- **"The base is always main."** It can be a release branch or a long-lived
  development branch.
- **"Base branch changes do not matter."** They do. They can create conflicts.
- **"The base can be switched freely."** Switching changes the whole basis of
  comparison.

## Related concepts

The base branch connects to the head branch, the pull request and the merge base.

## Sources

- GitHub's branch documentation describes branches and their roles.
- GitHub's pull request documentation describes base and head branches.
