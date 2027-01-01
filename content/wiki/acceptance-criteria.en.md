---
id: acceptance-criteria
lang: en
title: Acceptance criteria
summary: Acceptance criteria are observable conditions used to decide whether work meets the requirements.
status: published
level: intermediate
topics:
  - automation
synonyms:
  - acceptance criteria
  - definition of done
  - completion criteria
related:
  - check
  - review
  - regression
sources:
  - title: ISO/IEC/IEEE 29119-1 – Software testing concepts
    url: https://www.iso.org/standard/81291.html
  - title: GitHub – About pull requests
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
reviewedAt: 2027-01-01
---

## Short definition

Acceptance criteria are conditions written in advance and observable that the work
must meet. They turn the word "done" into something checkable.

## In plain language

Acceptance criteria are a checklist before departure. Without the list everyone
remembers different things, and something is always left behind.

## In more detail

A good condition is observable:

| Weak condition | Strong condition |
| --- | --- |
| "Works well" | "The page opens at 320 px width without horizontal scrolling" |
| "Fast" | "Build time under 30 s with this dataset" |
| "Error-free" | "All 19 tests pass at revision X" |

Conditions should be bound to a revision and an environment. Otherwise the same
condition can be interpreted differently at different times.

Acceptance criteria are not the same as tests. A condition states what must be
shown. A test is one way to show it.

## A practical example

Before release:

- [ ] Every old address works, including anchors.
- [ ] Every concept has a FI and an EN version.
- [ ] Drafts do not appear in the public build.
- [ ] The sitemap lists every indexable page.
- [ ] The page works without JavaScript.

The list is checkable. Each item can be shown true or false.

## Common misconceptions

- **"Acceptance criteria are bureaucracy."** They prevent disagreement about when
  work is finished.
- **"A criterion is the same as a request."** The request states the goal. The
  criterion states how the goal is verified.
- **"Criteria can change mid-work."** They can, but the change must be recorded
  and verified again.

## Related concepts

Acceptance criteria connect to checks, reviews and regressions.

## Sources

- ISO/IEC/IEEE 29119-1 defines the core concepts of software testing.
- GitHub's documentation describes recording conditions in a pull request.
