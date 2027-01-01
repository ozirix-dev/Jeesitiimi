---
id: preview
lang: en
title: Preview
summary: A preview is a separate deployment with its own address. It may be public, so the production address must be checked separately.
status: published
level: beginner
topics:
  - cloud
synonyms:
  - preview
  - preview deployment
  - staging
related:
  - deploy
  - rollback
  - cd
sources:
  - title: Cloudflare Pages – Preview deployments
    url: https://developers.cloudflare.com/pages/configuration/preview-deployments/
  - title: GitHub – REST API, deployments
    url: https://docs.github.com/en/rest/deployments/deployments
reviewedAt: 2027-01-01
---

## Short definition

A preview is a separate deployment with its own address. It lets a change be
checked before it replaces the live site.

## In plain language

A preview is like a dress rehearsal before opening night. An audience can watch,
but the box office is not open yet.

## In more detail

A preview usually appears automatically:

| Service | Preview source |
| --- | --- |
| Cloudflare Pages | The branch of a pull request |
| GitHub Pages | A separate environment |
| Own server | A separate subdomain |

Important points:

- **The address is public.** It cannot be treated as secret.
- **The environment differs from production.** Environment variables, database and
  cache can differ.
- **A preview is not an approval.** It is a verification stage.

The preview address is meant to be temporary. If it is shared onwards, it can take
on a life of its own.

## A practical example

```bash
gh pr view 19 --json comments --jq '.comments[].body' | Select-String "Preview URL"
```

The comment holds the preview address. Compare it with the production address:
the same page in a different environment.

## Common misconceptions

- **"A preview is private."** Usually it is not.
- **"What works in preview works in production."** The environment can differ.
- **"A preview replaces production."** It does not. It is a separate deployment.

## Related concepts

The preview connects to deployment, rollback and continuous delivery.

## Sources

- Cloudflare's documentation describes preview deployments.
- GitHub's documentation describes environments and keeping them separate.
