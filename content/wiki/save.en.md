---
id: save
lang: en
title: Save
summary: Saving writes an editor's changes to a file. It is not the same as a Git commit.
status: published
level: beginner
topics:
  - windows-linux-macos
synonyms:
  - save
  - write to disk
  - store
related:
  - commit
  - file-extension
sources:
  - title: "MDN – HTML: HyperText Markup Language"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML
  - title: Git – git-commit documentation
    url: https://git-scm.com/docs/git-commit
reviewedAt: 2027-01-01
---

## Short definition

Saving writes an editor's changes to a file on disk. It is an operating system
action, not a version control action.

## In plain language

Save is like writing a note on paper. A Git commit is like photographing the paper
and filing the photo. The paper can change, but the photo stays.

## In more detail

Two different things:

| Action | What it affects |
| --- | --- |
| Save (`Ctrl+S`) | The file on disk |
| Git commit (`git commit`) | The project history |

When you save, the file changes but Git knows nothing about it yet. `git status`
shows the changed files.

Auto-save can also mislead. An editor can save in the background, so the file has
already changed without the user pressing anything.

An important precaution: before a large change, save and make a Git commit. Then a
return is possible if the change fails.

## A practical example

```bash
git status
git diff
git add guide.md
git commit -m "Clarify the drive check order"
```

`git status` shows which files are saved on disk but not yet committed to Git.

## Common misconceptions

- **"Save and commit are the same."** They are not. The first writes the file, the
  second records history.
- **"Editor auto-save is enough."** It does not commit to Git.
- **"A saved file is safe."** It is on disk. A backup is a different matter.

## Related concepts

Saving connects to Git commits and file extensions.

## Sources

- Microsoft's help describes saving a document.
- The Git `git-commit` documentation describes recording history.
