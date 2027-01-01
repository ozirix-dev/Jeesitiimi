---
id: merge-conflict
lang: en
title: Merge conflict
summary: A merge conflict appears when Git cannot decide which of two changes to keep in the same place in a file.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - conflict
  - merge conflict
  - conflicting change
related:
  - merge-base
  - merge-commit
  - commit
guides:
  - /en/guides/github-pat
sources:
  - title: Git – git-merge documentation
    url: https://git-scm.com/docs/git-merge
  - title: GitHub – Resolving a merge conflict
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-on-github
reviewedAt: 2027-01-01
---

## Short definition

A merge conflict is a state where Git detects two different changes in the same
place but cannot tell which one is correct. Git stops and asks a person to
decide.

## In plain language

Two people edit the same sentence differently. Git can combine changes that
touch different places. When both touch the same place, Git does not guess. It
keeps both versions visible and marks the spot as a conflict.

## In more detail

A conflict usually comes from comparing three versions: the merge base, your
branch and the target branch. If only one side changed a spot, the change can be
taken directly. If both changed the same spot differently, Git marks the region:

```text
<<<<<<< HEAD
Current line in the target branch
=======
Another line in your branch
>>>>>>> feature/new-text
```

Resolving means leaving exactly the result you intend to publish. The markers
are removed, the file is validated and the change is finished with a commit.

A conflict is not a failure. It is a signal that Git found a situation it cannot
resolve safely on its own.

## A practical example

```bash
git switch main
git merge feature/new-text
# CONFLICT (content): Merge conflict in guide.md

git status
# both modified: guide.md

# Edit the file into the intended result and remove the markers
git add guide.md
git commit
```

Run the project tests before committing. Removing the markers does not prove the
result works.

## Common misconceptions

- **"You must pick one side."** The right answer often combines both intents.
  That is why both branches must be understood before resolving.
- **"Deleting the markers is enough."** The file can be syntactically valid yet
  functionally wrong.
- **"A conflict means someone made a mistake."** It is a normal outcome when two
  pieces of work touch the same place.

## Related concepts

Understanding the resolution requires the concepts of merge base, merge commit
and commit.

## Sources

- The Git `git-merge` documentation describes how conflicts arise and how they
  are resolved.
- GitHub's guide shows resolving a conflict in the browser.
