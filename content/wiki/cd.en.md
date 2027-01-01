---
id: cd
lang: en
title: Continuous delivery
summary: Continuous delivery keeps every change releasable through a repeatable process, while a person still decides when to release.
status: published
level: intermediate
topics:
  - automation
synonyms:
  - CD
  - continuous delivery
  - releasable
related:
  - ci
  - deploy
  - artifact
sources:
  - title: Martin Fowler – Continuous Delivery
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
  - title: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
reviewedAt: 2027-01-01
---

## Short definition

Continuous delivery means every accepted change is technically releasable. The
release decision can still belong to a person.

## In plain language

Continuous delivery is like a parcel packed in advance. It is sealed, addressed
and checked. It can ship at any moment, but someone decides when.

## In more detail

The chain is built from stages: build, test, package, approval and release. Each
stage produces a result the next stage can trust. The package is identified by a
version or digest so it is possible to prove what was actually released.

The difference from continuous deployment is the decision:

| Model | Who decides the release |
| --- | --- |
| Continuous delivery | A person or a separate approval |
| Continuous deployment | Automation once the gates pass |

Continuous delivery requires the release to be repeatable. A release performed
by hand from memory is not continuous delivery.

## A practical example

```bash
npm ci
npm test
npm run build
# the artifact digest is recorded
sha256sum dist/app.zip
```

The same script runs locally and in CI. If the results differ, the difference
must be explained before release.

## Common misconceptions

- **"Continuous delivery releases automatically."** It keeps things ready.
  Releasing is a separate decision.
- **"CI alone is enough."** CI checks the change. CD makes the result a
  repeatable package.
- **"Gates can be skipped in an emergency."** A skip must be recorded and
  repaired afterwards, or the process loses its meaning.

## Related concepts

Continuous delivery connects to continuous integration, deployment and the
artifact.

## Sources

- Martin Fowler's definition describes the principle of continuous delivery.
- Fowler's CI article describes the background of integration and repeatability.
