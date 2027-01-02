---
id: ci
lang: en
title: Continuous integration
summary: Continuous integration (CI) means merging small changes into a shared branch frequently and using automated checks to see how they work together.
status: published
level: beginner
topics:
  - automation
synonyms:
  - CI
  - Kenkuru CI
  - GitHub CI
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
  - title: JeesiTiimi – Kenkuru CI, PR #19
    url: https://github.com/ozirix-dev/Jeesitiimi/blob/main/docs/ci/2027-01-01-pr19-kenkuru-ci-verification.md
  - title: JeesiTiimi – Verify
    url: https://github.com/ozirix-dev/Jeesitiimi/blob/main/.github/workflows/verify.yml
reviewedAt: 2027-01-02
---

## Short definition

Continuous integration (CI) means merging small changes into a shared branch
frequently. Automated checks give developers quick feedback when those
changes fail to work together.

## In plain language

Two developers edit the same site. One renames an image file while the other
uses its old name in a new guide. Each change can work on its own. Once the
changes are combined, a broken link check can reveal that the image is missing.

## CI, Kenkuru CI and GitHub CI

CI is a development practice. In this guide, Kenkuru CI and GitHub CI describe
where the automated checks run.

- **Kenkuru CI** runs selected checks on a local workstation. A check profile
  determines what the run covers. Kenkuru CI can send the result to GitHub
  for display on a pull request.
- **GitHub CI** here means a GitHub Actions workflow running on a machine
  hosted by GitHub. JeesiTiimi calls its workflow `Verify` and displays
  the check as `Jeesitiimi verification`.

Both results can appear on the same pull request. Open the check details to
see who ran it and what it covered.

## In more detail

| Stage | Task |
| --- | --- |
| Trigger | For example, a push to a branch or a new pull request |
| Environment | Select the operating system and software versions |
| Install | Install dependencies from a lockfile |
| Check | Run selected tests and build the site when needed |
| Result | Record the outcome and the identifier of the tested revision |

## A practical example

On JeesiTiimi pull request #19, Kenkuru CI reported a green result to GitHub.
The run checked only the integrity of the Git repository. The site tests and
build were outside the scope of that check.

When the content of a JeesiTiimi guide changes, the `Verify` workflow in
GitHub Actions checks the Markdown and runs these commands among others.

```bash
npm ci
npm test
npm run build
```

`npm ci` installs the dependencies listed in the lockfile. `npm test` runs
the tests. `npm run build` builds the site and verifies the generated pages.

If the author adds a commit to the pull request, compare the revision
identifier (SHA) on the check with the latest commit's identifier.
An earlier green result applies only to the revision tested at the time.

## Common misconceptions

- **"Green CI means the change is correct."** It means the defined checks passed.
- **"Rerun CI until it passes."** An occasional green hides the root cause.
- **"CI is the same as release."** CI checks. Release is a separate stage.

## Related concepts

Continuous integration connects to continuous delivery, checks and assertions.

## Sources

- Fowler's CI article describes the principle and practices.
- GitHub's documentation describes status checks and how they bind to a revision.
- The PR #19 report describes the Kenkuru CI run. The Verify workflow lists
  the checks that GitHub Actions runs for each type of change.
