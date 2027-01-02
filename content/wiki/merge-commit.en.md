---
id: merge-commit
lang: en
title: Merge commit
summary: A merge commit has two or more parents, usually two. It joins the histories of the branches.
status: published
level: intermediate
topics:
  - git-github
synonyms:
  - merge commit
  - merge revision
  - joined commit
related:
  - merge-base
  - merge-conflict
  - commit
sources:
  - title: Git – git-merge documentation
    url: https://git-scm.com/docs/git-merge
  - title: Git – git-commit documentation
    url: https://git-scm.com/docs/git-commit
reviewedAt: 2027-01-01
---

## Short definition

A merge commit is a Git commit with more than one parent. Usually there are two:
the tip of the target branch and the tip of the branch being merged.

## In plain language

An ordinary commit says "I built this on top of the previous one". A merge
commit says "I joined these two pieces of work". It is the receipt that two
separate histories met at a particular point.

## In more detail

When Git merges two branches without a fast-forward, it creates a new commit with
two parents:

```text
A --- B --- C ------- M   (main)
       \             /
        D --- E --- F     (feature)
```

Commit `M` has two parents: `C` and `F`. That is how the history keeps the record
of which changes came from which branch.

A merge commit is useful when the shape of the branches should be preserved. It
can also be avoided:

| Approach | Result |
| --- | --- |
| `git merge` | Fast-forward if possible. Divergent branches need a merge commit. |
| `git merge --ff-only` | Fast-forward only, no merge commit |
| `git rebase` | Linear history without a merge commit |
| `git merge --squash` | Stages the changes. Run `git commit` separately to record a single-parent commit. |

This is not a matter of taste: the choice affects how the history can later be
inspected and reverted.

## A practical example

```bash
git switch main
git merge --no-ff feature/calculator -m "Merge the calculator fix"
git log --oneline --graph -5
```

`--no-ff` forces a merge commit even when a fast-forward would be possible. That
makes it obvious that this was a separate unit of work.

## Common misconceptions

- **"A merge commit contains all the changes again."** It does not copy changes.
  It records the merged snapshot and points to its parents.
- **"Merging and rebasing produce the same history."** They produce a different
  structure even when the final file state is identical.
- **"A merge commit is always better."** On a long-lived branch it helps, but
  frequent merging can make the history hard to read.

## Related concepts

The merge commit connects to the merge base and to resolving conflicts.

## Sources

- The Git `git-merge` documentation describes merging and its options.
- The Git `git-commit` documentation describes the commit and parent structure.
