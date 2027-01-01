---
id: head-branch
lang: en
title: Head branch
summary: The head branch is the branch that contains the changes a pull request proposes.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - head branch
  - source branch
  - feature branch
related:
  - base-branch
  - pull-request
  - branch
sources:
  - title: GitHub – About branches
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
  - title: Git – git-branch documentation
    url: https://git-scm.com/docs/git-branch
reviewedAt: 2027-01-01
---

## Short definition

The head branch holds the changes a pull request proposes to merge. It is the
working branch, not the receiver.

## In plain language

The head branch is the folder where the work was done. The base branch is the
folder the work should move into.

## In more detail

The head branch can live:

| Location | Meaning |
| --- | --- |
| Same repository | A branch in the same repo |
| Fork | A branch in another user's copy |
| Private branch | Visible only to certain users |

The head branch name is not permanent. If the branch is deleted after merging, the
pull request keeps the recorded revision but can no longer update.

The head branch should cover one purpose. If it holds three separate concerns,
review becomes harder and reverting becomes risky.

## A practical example

```bash
git switch -c fix/drive-guide
# changes and commits
git push -u origin fix/drive-guide
```

`fix/drive-guide` is the head branch. It describes the purpose, not the person.

## Common misconceptions

- **"The head branch is a copy of the base."** It is a separate line of work.
- **"The branch can be deleted during review."** Merging is blocked or the pull
  request closes.
- **"The branch name is a technical detail."** The name states the purpose and
  helps others find the work.

## Related concepts

The head branch connects to the base branch, the pull request and branches.

## Sources

- GitHub's branch documentation describes branches and their use.
- The Git `git-branch` documentation describes branch management.
