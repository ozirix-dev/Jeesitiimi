---
id: remote
lang: en
title: Remote
summary: A remote is a Git repository hosted elsewhere, such as on GitHub or another machine, that local commits are pushed to and fetched from.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - remote
  - origin
  - remote repository
related:
  - push
  - repository
  - branch
sources:
  - title: Git – git-remote documentation
    url: https://git-scm.com/docs/git-remote
  - title: GitHub – About remote repositories
    url: https://docs.github.com/en/get-started/git-basics/about-remote-repositories
reviewedAt: 2027-01-01
---

## Short definition

A remote is a Git repository located elsewhere: on GitHub, another server or
another machine. The local repository pushes to it and fetches from it.

## In plain language

The remote is a shared archive. Your machine is the workbench and the remote is
where finished work is stored and other people's work is collected.

## In more detail

Common commands:

| Command | Task |
| --- | --- |
| `git remote -v` | Show remote addresses |
| `git fetch` | Download changes without merging |
| `git pull` | Download and merge |
| `git push` | Upload your commits |

The name `origin` is the agreed default for the first remote. The name is not
magic: it can be renamed, and several remotes can exist.

A remote is not automatically a backup. If every commit lives only in the remote
and the remote is deleted, the work is gone. Conversely, work in a remote is not a
backup until its restore has been tested.

## A practical example

```bash
git remote -v
git fetch origin
git status
```

`git fetch` does not change your files. It updates knowledge of what the remote
holds. Only `git merge` or `git pull` combines the changes.

## Common misconceptions

- **"Push is a backup."** It is a copy on a server, not a restore test.
- **"Fetch and pull are the same."** Fetch downloads, pull merges.
- **"A remote is always GitHub."** It can be any Git server.

## Related concepts

The remote connects to push, repositories and branches.

## Sources

- The Git `git-remote` documentation describes managing remotes.
- GitHub's documentation describes the role of remote repositories.
