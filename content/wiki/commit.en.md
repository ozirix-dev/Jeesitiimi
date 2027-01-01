---
id: commit
lang: en
title: Commit
summary: A commit is a named point in a project's history. Saving a file in an editor does not create one.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - commit
  - revision
  - snapshot
related:
  - merge-commit
  - merge-base
  - staging-area
sources:
  - title: Git – git-commit documentation
    url: https://git-scm.com/docs/git-commit
  - title: Git – Git Basics, recording changes
    url: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository
reviewedAt: 2027-01-01
---

## Short definition

A commit is a permanent entry in a project's history. It records the selected
content, the author, the time and a message, and you can return to it later.

## In plain language

A commit is like a photograph of the project at a moment in time. The editor's
save button writes the file to disk but does not take the photograph. `git
commit` takes it.

## In more detail

A commit is created in three stages:

1. **Working tree.** You edit a file. The change exists but is not yet selected.
2. **Staging area.** `git add` moves the selected changes into the next commit.
3. **Commit.** `git commit` locks the selected content into the history.

A commit has a unique hash, a parent (or several), an author, a timestamp and a
message. The message should explain why the change was made, not merely which
files changed.

A good message is short and reasoned:

```text
Fix external drive detection on Windows 11

The old guide told readers to format the disk, which would have destroyed
their files. The new guide checks the drive letter and cable first.
```

## A practical example

```bash
git status
git diff
git add guide.md
git diff --cached
git commit -m "Clarify the drive check order"
```

`git diff --cached` matters: it shows exactly what is about to be committed.
Without it, a file you did not intend to publish can slip in.

## Common misconceptions

- **"Saving a file is the same as committing."** The editor's save does not touch
  Git history.
- **"A commit can be changed freely afterwards."** Technically yes, but in shared
  history it breaks other people's work.
- **"The message does not matter."** The message is the only explanation that
  survives for years.

## Related concepts

The commit connects to the merge commit, the merge base and the staging area.

## Sources

- The Git `git-commit` documentation describes the command and its options.
- The Git book chapter describes the stages of recording changes.
