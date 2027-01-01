---
id: repository
lang: en
title: Repository
summary: A repository is a project's files together with its full version history. It can live locally, on a remote or both.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - repository
  - repo
  - project history
related:
  - git
  - remote
  - branch
sources:
  - title: Git – gitglossary, repository
    url: https://git-scm.com/docs/gitglossary
  - title: GitHub – About repositories
    url: https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories
reviewedAt: 2027-01-01
---

## Short definition

A repository is a project's files together with its version history. It holds
commits, branches and settings.

## In plain language

A repository is like a folder with a memory. The folder shows the current state,
but the repository also remembers what was there before and why.

## In more detail

A repository has two parts:

| Part | Content |
| --- | --- |
| Working tree | Files as they appear |
| `.git` directory | History, branches, settings |

Common situations:

| Situation | Meaning |
| --- | --- |
| Local repository | Only on your own machine |
| Remote repository | On a service such as GitHub |
| Clone | A local copy of a remote |
| Fork | A copy on another user's account |

A clone and a fork differ: a clone is a local copy, a fork is a copy on the server
that can propose changes back to the original.

A repository can be private or public. Secrets must never be committed to a public
repository, because a value recorded in history is hard to remove entirely.

## A practical example

```bash
git clone https://github.com/ozirix-dev/Jeesitiimi.git
cd Jeesitiimi
git status
```

These commands create a local clone and show its state.

## Common misconceptions

- **"A repository is the same as a folder."** A folder is files. A repository
  holds history.
- **"A file can be removed from a public repo."** A trace remains in history.
- **"A clone and a fork are the same."** A clone is local, a fork is on the server.

## Related concepts

The repository connects to Git, remotes and branches.

## Sources

- The Git glossary defines the concept of a repository.
- GitHub's documentation describes repositories and their management.
