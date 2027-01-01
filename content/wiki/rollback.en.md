---
id: rollback
lang: en
title: Rollback
summary: A rollback puts an earlier working deployment back into use. The source code must be checked separately.
status: published
level: intermediate
topics:
  - cloud
synonyms:
  - rollback
  - revert deployment
  - roll back
related:
  - deploy
  - rto
  - artifact
sources:
  - title: Martin Fowler – BlueGreenDeployment
    url: https://martinfowler.com/bliki/BlueGreenDeployment.html
  - title: GitHub – Deploying with GitHub Actions
    url: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments
reviewedAt: 2027-01-01
---

## Short definition

A rollback means returning to an earlier working version. It is an operation, not
just a command.

## In plain language

A rollback is like stepping back on a narrow path. It takes you to a safer point,
but it does not fix why the path failed.

## In more detail

Rollback approaches:

| Approach | Speed | Note |
| --- | --- | --- |
| Point to the previous deployment | Seconds | Requires the old version to exist |
| Publish an earlier artifact | Minutes | Requires the stored artifact |
| Redeploy a Git revision | Minutes | Requires a new build |
| Restore the database | Varies | Can lose data |

Two things must be separated:

1. **Application rollback.** The old code goes back into use.
2. **Data restore.** The database returns to an earlier state.

If only the application is rolled back while the database has already changed for
the new version, the old code can break. A rollback plan therefore covers both.

Rollback must be rehearsed. An unrehearsed rollback usually takes longer than
planned and fails more often.

## A practical example

```bash
git log --oneline -5
# choose the most recent working revision
```

On Cloudflare Pages, a previous deployment can be restored from the dashboard.
What matters is that the old deployment still exists.

## Common misconceptions

- **"A rollback fixes the root cause."** It does not. It restores service.
- **"A rollback is always possible."** Only when the old version is stored and
  restorable.
- **"A rollback is risk-free."** Database changes and caches can make it risky.

## Related concepts

Rollback connects to deployment, the recovery time objective and artifacts.

## Sources

- Fowler's article describes blue-green deployment and rollback.
- GitHub's documentation describes managing deployments.
