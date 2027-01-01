---
id: ci
lang: en
title: Continuous integration
summary: Continuous integration builds and checks changes automatically as soon as they reach a shared branch.
status: published
level: beginner
topics:
  - automation
synonyms:
  - CI
  - continuous integration
  - automated checks
related:
  - cd
  - check
  - assertion
sources:
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
  - title: GitHub – About status checks
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks
reviewedAt: 2027-01-01
---

## Short definition

Continuous integration means every change is built and tested automatically. The
result is tied to a specific revision.

## In plain language

Continuous integration is like an inspection gate for every change. Nobody passes
unnoticed, and every inspection leaves a record.

## In more detail

The chain usually consists of:

| Stage | Task |
| --- | --- |
| Trigger | Push, pull request or schedule |
| Environment | A pinned runtime version |
| Install | Dependencies installed from a lockfile |
| Check | Tests, build, lint |
| Result | Pass or fail, attached to the revision |

One key principle: the result must be bound to an exact revision. A result from
"some earlier run" proves nothing about the current version.

CI does not replace review. It checks what has been automated.

## A practical example

```bash
npm ci
npm test
npm run build
```

`npm ci` installs exactly the locked version. `npm install` can update
dependencies, which makes the result hard to reproduce.

## Common misconceptions

- **"Green CI means the change is correct."** It means the defined checks passed.
- **"Rerun CI until it passes."** An occasional green hides the root cause.
- **"CI is the same as release."** CI checks. Release is a separate stage.

## Related concepts

Continuous integration connects to continuous delivery, checks and assertions.

## Sources

- Fowler's CI article describes the principle and practices.
- GitHub's documentation describes status checks and how they bind to a revision.
