---
id: rpo
lang: en
title: Recovery point objective
summary: The recovery point objective, or RPO, states how much data may be lost when an incident happens.
status: published
level: intermediate
topics:
  - cloud
synonyms:
  - RPO
  - recovery point objective
  - tolerable data loss
related:
  - rto
  - snapshot
sources:
  - title: AWS – Disaster recovery options in the cloud
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - title: NIST – Contingency Planning Guide, SP 800-34
    url: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
reviewedAt: 2027-01-01
---

## Short definition

The recovery point objective states the maximum acceptable data loss measured in
time. It answers: how old a state is still acceptable to return to?

## In plain language

If a backup is taken once a day, the worst case loses almost a full day of work.
If that is acceptable, the objective is 24 hours. If not, copies must be taken
more often.

## In more detail

RPO is defined from business needs, not from technology. It sets the requirement
for copy frequency and data transfer.

| RPO | Typical approach |
| --- | --- |
| 24 h | A nightly backup |
| 1 h | An hourly copy |
| 5 min | Continuous log shipping |
| 0 | Synchronous replication |

A smaller RPO means more transfer, more storage and more cost. The objective must
therefore be set deliberately, not "as good as possible".

RPO does not state how quickly service returns. That is the recovery time
objective.

## A practical example

An online shop's order database: if an hour of orders is lost overnight,
customers must order again and some will not. The objective may be one hour.
That requires an hourly copy and a tested restore.

## Common misconceptions

- **"RPO is the same as RTO."** RPO measures data loss, RTO measures downtime.
- **"A small RPO is always right."** It costs money. The objective must match the
  real impact of the loss.
- **"A backup is enough."** Only a tested restore shows that the objective is met.

## Related concepts

The recovery point objective connects to the recovery time objective and to
snapshots.

## Sources

- AWS's recovery guidance describes the role of RPO and RTO in choosing a
  strategy.
- NIST's contingency planning guide describes how objectives are defined.
