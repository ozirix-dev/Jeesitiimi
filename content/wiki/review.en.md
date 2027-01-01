---
id: review
lang: en
title: Review
summary: A review compares a change against agreed conditions and gives reasoned feedback before a decision.
status: published
level: beginner
topics:
  - git-github
synonyms:
  - review
  - code review
  - peer review
related:
  - pull-request
  - acceptance-criteria
  - check
sources:
  - title: GitHub – About pull request reviews
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews
  - title: Google – Code Review Developer Guide
    url: https://google.github.io/eng-practices/review/
reviewedAt: 2027-01-01
---

## Short definition

A review assesses a change before it is accepted. The reviewer compares the change
against the conditions and states what must be fixed and why.

## In plain language

A review is a second pair of eyes before departure. It is not distrust; it is a way
to notice what the author has become blind to.

## In more detail

What a review examines:

| Target | Question |
| --- | --- |
| Purpose | Does the change match what was described? |
| Scope | Did anything unrelated slip in? |
| Correctness | Does the solution hold at the edges? |
| Security | Is input and authorisation handled correctly? |
| Tests | Do the tests prove their claims? |
| Maintainability | Will the next reader understand it? |

Good feedback is specific and reasoned. "This is bad" does not help. "This skips
the empty-value check, so search crashes" does.

A review is not the same as an automated check. A person notices problems of
purpose and scope that tests cannot see.

## A practical example

```bash
gh pr diff 19
gh pr review 19 --comment --body "Scope: the change also touches search. Is that intentional?"
```

The comment targets a specific question rather than a general opinion.

## Common misconceptions

- **"A review is an approval."** It is an assessment. Approval is a separate
  decision.
- **"The reviewer fixes the defects."** The reviewer points them out. Ownership
  stays with the author.
- **"Green CI replaces review."** CI does not judge purpose or scope.

## Related concepts

Review connects to the pull request, acceptance criteria and checks.

## Sources

- GitHub's review documentation describes reviewing and deciding.
- Google's review guide describes the principles of giving feedback.
