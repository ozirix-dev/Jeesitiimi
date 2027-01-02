---
id: pull-request
lang: en
title: Pull request
summary: A pull request asks someone to review a branch's changes before they are merged into the target branch.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - pull request
  - PR
  - merge request
related:
  - commit
  - diff
  - merge-conflict
sources:
  - title: GitHub – About pull requests
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
  - title: GitHub – About branches
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
  - title: GitHub – Draft pull requests
    url: https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/changing-the-stage-of-a-pull-request
reviewedAt: 2027-01-02
---

## Short definition

A pull request asks to merge a branch's changes into a target branch. It shows
the diff, collects discussion and records the decision.

## In plain language

A pull request is like an offer left on the table for assessment. Nobody accepts
it blind: the diff shows what changes, and the discussion explains why.

## In more detail

A pull request always involves two branches:

| Role | Meaning |
| --- | --- |
| Head branch | Contains the proposed changes |
| Base branch | The branch the changes should merge into |

The request shows:

- **The diff.** Which lines were added and removed.
- **The commits.** Which commits the branch brings along.
- **Checks.** Automated tests and their results.
- **Discussion.** Review notes and replies.

A good pull request is narrow: one purpose, a reasoned description and the tests
that are needed. A large request with many separate concerns is hard to review
and hard to revert.

A pull request is not the same as a merge. It can wait a long time, and its
content can change before the decision.

## A practical example

```bash
git switch -c fix/drive-guide
# make the changes
git add guide.md
git commit -m "Clarify the drive check order"
git push -u origin fix/drive-guide
gh pr create --draft --title "Clarify the drive check order" --body "..."
```

A draft PR cannot be merged. For a long-lived planning draft, add
**🔒 NEVER MERGE** to the title. A title alone does not block merging,
so keep the PR in Draft and do not mark it Ready. Move approved changes
through a separate PR. See [main branch protection](/en/guides/github-main-branch-protection)
and the [GitHub Pro comparison](/en/guides/github-pro).

## Common misconceptions

- **"A pull request publishes the change."** It proposes. Publishing is a
  separate action.
- **"Green CI means ready."** The tests may cover only part of the requirements.
- **"The description is a formality."** The description states the purpose the
  diff cannot show.

## Related concepts

The pull request connects to the commit, the diff and resolving conflicts.

## Sources

- GitHub's pull request documentation describes the lifecycle and roles.
- GitHub's branch documentation explains head and base branches.
