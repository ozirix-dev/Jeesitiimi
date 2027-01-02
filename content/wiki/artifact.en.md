---
id: artifact
lang: en
title: Artifact
summary: An artifact is a file or package produced by a workflow, such as a release archive, test report or log.
status: published
level: beginner
topics:
  - automation
synonyms:
  - artifact
  - build output
  - release package
related:
  - ci
  - cd
  - digest
sources:
  - title: GitHub – Storing workflow data as artifacts
    url: https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts
  - title: Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
reviewedAt: 2027-01-01
---

## Short definition

A build or test run can produce several artifacts. A release package is ready
for distribution. Test reports and logs help you understand what happened.

## In plain language

An artifact is the baked loaf rather than the recipe. The recipe is the source
code; the loaf is what is sold. To know what you are selling, you must know the
loaf.

## In more detail

Examples:

| Context | Artifact |
| --- | --- |
| Website | Static HTML files and assets |
| Node.js | A packaged `dist/` or npm package |
| Container | A container image |
| Mobile app | A signed installation package |

A good release package is:

- **Reproducible.** The same source and environment produce the same result.
- **Identified.** A digest or version states which package it is.
- **Self-contained.** It does not need the source code to run.

The relationship between artifact and source must be provable. Otherwise nobody
knows what is actually in production.

## A practical example

```bash
npm run build
sha256sum dist/index.html
```

The digest is recorded with the release. Later it is possible to check whether
production holds the same file.

## Common misconceptions

- **"An artifact is the same as source code."** It is a result derived from source.
- **"A version number is enough."** A number can be reassigned to different
  content. A digest cannot.
- **"Production can be fixed by hand."** Then production no longer matches any
  recorded revision.

## Related concepts

The artifact connects to continuous integration, continuous delivery and digests.

## Sources

- GitHub's documentation describes storing workflow artifacts.
- Docker's introduction describes the relationship between an image and a
  container.
