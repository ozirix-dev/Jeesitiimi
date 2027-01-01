---
id: check
lang: en
title: Check
summary: A check is a scoped test bound to a specific revision with a clear result.
status: published
level: beginner
topics:
  - automation
synonyms:
  - check
  - status check
  - CI check
related:
  - ci
  - assertion
  - acceptance-criteria
sources:
  - title: GitHub – About status checks
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
reviewedAt: 2027-01-01
---

## Short definition

A check is a scoped test bound to a particular revision that produces a result:
passed, failed or cancelled.

## In plain language

A check is like a stamp in a passport. It says this exact version passed this
exact inspection. Another version's stamp does not carry over.

## In more detail

A check has:

| Property | Meaning |
| --- | --- |
| Target | The revision the check covers |
| Scope | What is checked and what is not |
| Result | Passed, failed, cancelled |
| Duration | How long the check took |
| Evidence | Logs and output |

One important distinction: "ran" and "passed" are different. A run can fail on
infrastructure before a single test executed. Then the result says nothing about
the code.

A check must always be read together with its scope. A test that covers only
Markdown proves nothing about the site's structure.

## A practical example

```bash
gh pr checks 19
```

The output lists which checks are complete and which are still running. A green
colour alone does not say what was checked.

## Common misconceptions

- **"A green check means ready."** It means that particular scoped test passed.
- **"A failed check is always the code's fault."** The environment can fail too.
- **"A check can be carried over to another revision."** The result is bound to
  the revision.

## Related concepts

A check connects to continuous integration, assertions and acceptance criteria.

## Sources

- GitHub's documentation describes status checks and how they bind to a revision.
- Fowler's CI article describes the value of feedback.
