---
id: git
lang: en
title: Git
summary: Git is a version control system that records file changes locally and makes comparison and recovery possible.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - Git
  - version control
  - source control
related:
  - commit
  - branch
  - repository
sources:
  - title: Git – Reference
    url: https://git-scm.com/docs
  - title: Git – About Version Control
    url: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control
reviewedAt: 2027-01-01
---

## Short definition

Git is a version control system. It records a project's history so every change can
later be found, compared and reverted if needed.

## In plain language

Git is a time machine for a project. You can see what a file looked like a week
ago, compare two versions and go back if a new attempt did not work.

## In more detail

Git stores data as commits. Every commit has:

| Part | Meaning |
| --- | --- |
| Hash | Unique identifier |
| Parent | The previous commit |
| Author and time | Who and when |
| Message | Why the change was made |
| Tree | The file state at commit time |

Git works locally. A remote is needed only when the work is shared. That is an
important difference from many cloud services: the history exists without a
network.

Git is not the same as GitHub. GitHub is a service that hosts Git repositories and
adds pull requests, review and automation on top.

## A practical example

```bash
git init
git add .
git commit -m "First version"
git log --oneline
```

These four commands are enough to start: create a repo, select content, commit and
read the history.

## Common misconceptions

- **"Git and GitHub are the same thing."** Git is a tool, GitHub is a service.
- **"Git is a backup."** It is version history. A backup needs a separate copy and
  a restore test.
- **"Git is only for programmers."** The same tool works for any files, including
  text and configuration.

## Related concepts

Git connects to commits, branches and repositories.

## Sources

- Git's official reference collects the commands.
- The Git book introduction describes the principle of version control.
