---
id: rto
lang: en
title: Recovery time objective
summary: The recovery time objective, or RTO, states how quickly a service must be usable again after an incident.
status: published
level: intermediate
topics:
  - cloud
synonyms:
  - RTO
  - recovery time objective
  - acceptable downtime
related:
  - rpo
  - snapshot
  - rollback
sources:
  - title: AWS – Disaster recovery options in the cloud
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - title: NIST – Contingency Planning Guide, SP 800-34
    url: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
reviewedAt: 2027-01-01
---

## Short definition

The recovery time objective states the maximum acceptable downtime. It answers:
how long may the service be unavailable?

## In plain language

If a shop says the storefront may be down for at most two hours, the objective is
two hours. The restore must then be rehearsed and measured, not guessed.

## In more detail

RTO sets requirements for recovery speed. It shapes the architecture:

| RTO | Typical approach |
| --- | --- |
| Days | Manual restore from a backup |
| Hours | Automated restore with prepared images |
| Minutes | A warm standby system |
| Seconds | Active replication |

RTO is measured from the moment a fault is detected to the moment the service
works at the agreed level. Starting a process is not enough if users cannot do
what the service exists for.

The objective must be tested. An unrehearsed restore usually takes longer than
planned.

## A practical example

```bash
# Measure a restore into a separate environment
time sqlite3 new.db ".restore 'booking-2027-01-01.db'"
time sqlite3 new.db "PRAGMA integrity_check;"
```

The measurement shows the real duration. If the result exceeds the objective,
either the objective or the method is wrong.

## Common misconceptions

- **"RTO is how long fixing the fault takes."** It is restoring service, not
  fixing the root cause.
- **"A fast start is enough."** The service must work correctly, not merely start.
- **"RTO is a technical matter."** It is a business decision that drives
  technology.

## Related concepts

The recovery time objective connects to the recovery point objective, snapshots
and rollback.

## Sources

- AWS's recovery guidance describes the role of RTO in choosing a strategy.
- NIST's contingency planning guide describes how objectives are defined.
