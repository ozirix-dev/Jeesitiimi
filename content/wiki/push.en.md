---
id: push
lang: en
title: Push
summary: A push transfers local Git commits to a remote repository. It does not by itself mean the site was updated.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - push
  - upload commits
  - send commits
related:
  - remote
  - branch
  - deploy
sources:
  - title: Git – git-push documentation
    url: https://git-scm.com/docs/git-push
  - title: GitHub – Pushing commits to a remote repository
    url: https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository
reviewedAt: 2027-01-01
---

## Short definition

A push sends local commits to a remote repository. It is a transfer, not a
deployment.

## In plain language

A push is like taking a letter to the post office. The letter is on its way, but
the recipient has not read it or acted on it yet.

## In more detail

```bash
git push
git push -u origin fix/drive-guide
```

`-u` sets the remote and branch as the default so a later `git push` is enough.

A push can fail:

| Cause | Meaning |
| --- | --- |
| No permission | Authentication or authorisation is missing |
| Remote is ahead | The local branch is out of date |
| Protected branch | Direct pushes are blocked |
| Network error | The connection broke |

Protected branches are deliberate. They force changes through a pull request so
review and checks cannot be skipped.

A push does not trigger a deployment unless one is explicitly connected. That must
be checked separately.

## A practical example

```bash
git push -u origin fix/drive-guide
git status
```

`git status` reports whether the local branch is ahead of or behind the remote.

## Common misconceptions

- **"Push publishes the site."** Only when publishing is connected to it.
- **"Push is a backup."** It is a copy on a server, not a restore test.
- **"Push fixes a conflict."** It does not. The conflict must be resolved first.

## Related concepts

Push connects to the remote, branches and deployment.

## Sources

- The Git `git-push` documentation describes the command and its options.
- GitHub's documentation describes pushing commits to a remote.
