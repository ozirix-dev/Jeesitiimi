---
id: deploy
lang: en
title: Deployment
summary: A deployment moves a chosen version into an environment where users can reach it. It is a separate action bound to a specific revision.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - deploy
  - deployment
  - release
related:
  - preview
  - rollback
  - artifact
sources:
  - title: GitHub – REST API, deployments
    url: https://docs.github.com/en/rest/deployments/deployments
  - title: Cloudflare Pages – Get started
    url: https://developers.cloudflare.com/pages/get-started/
reviewedAt: 2027-01-01
---

## Short definition

A deployment moves a chosen version into an environment where users can reach it.
It is not the same as a commit or a push.

## In plain language

A deployment is like carrying goods to the shop shelf. The goods can be made and
packed, but only on the shelf are they available to the customer.

## In more detail

A deployment includes:

| Stage | Task |
| --- | --- |
| Build | An artifact is produced from source |
| Transfer | The artifact moves to the target environment |
| Release | Traffic is directed to the new version |
| Verify | The service is confirmed to work |

One key principle: the deployment must be traceable. When the revision in
production is known, it is possible to reason about what is there and what is
missing.

A deployment can fail partially. The site may open while a background service does
not work. That is why a deployment is followed by a separate check, not an
assumption.

## A practical example

```bash
gh pr merge 19 --squash
# or Cloudflare Pages publishes the main branch automatically
curl -sI https://jeesitiimi.com | head -1
```

The status code shows the site answers. It does not yet show that everything
works, so further checks are needed.

## Common misconceptions

- **"Push is deployment."** Push transfers commits to the remote.
- **"A deployment is done when the command returns."** The service may need time
  and verification.
- **"Production can be changed by hand."** Then production no longer matches a
  recorded revision.

## Related concepts

Deployment connects to preview, rollback and artifacts.

## Sources

- GitHub's documentation describes deployments and environments.
- Cloudflare's documentation describes publishing a site.
