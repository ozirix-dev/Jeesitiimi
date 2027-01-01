---
id: baseline
lang: en
title: Baseline
summary: A baseline is a chosen reference set or state against which a new candidate is compared. Without it a change cannot be measured.
status: published
level: intermediate
topics:
  - automation
synonyms:
  - baseline
  - reference
  - starting point
related:
  - snapshot
  - regression
  - check
sources:
  - title: NIST – Contingency Planning Guide, SP 800-34
    url: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
  - title: Git – git-diff documentation
    url: https://git-scm.com/docs/git-diff
reviewedAt: 2027-01-01
---

## Short definition

A baseline is a fixed starting point against which a later result is compared.
It makes a change measurable and repeatable.

## In plain language

A baseline is the starting line of a race. Without the line nobody can say whether
the time improved or got worse.

## In more detail

A baseline can be:

| Target | Example |
| --- | --- |
| Files | A file list with digests |
| Performance | A measured duration and environment |
| Test result | A test run at a specific revision |
| Content | A published version and its date |

A good baseline records the conditions too. A bare number such as "18.69 s"
means nothing without the machine, the data and the time of the run.

A baseline ages. When the environment changes, the old figure is no longer
comparable, and a new baseline must be measured.

## A practical example

```powershell
Get-ChildItem -Recurse -File | ForEach-Object {
  [pscustomobject]@{
    Path = $_.FullName
    Hash = (Get-FileHash $_.FullName -Algorithm SHA256).Hash
  }
} | Export-Csv baseline.csv -NoTypeInformation
```

Later the same command produces a new list, and the differences show what changed.

## Common misconceptions

- **"A baseline is just an old file."** It is a chosen and documented reference,
  not any copy.
- **"Comparison is always possible afterwards."** It is not, if the baseline was
  never stored.
- **"One measurement is enough."** A single result can be coincidence.

## Related concepts

The baseline connects to the snapshot, to regressions and to checks.

## Sources

- NIST's guide describes the principles of measurement and reference levels.
- The Git `git-diff` documentation describes comparing two versions.
