---
lang: en
id: rollback
slug: rollback-drill
title: "Rehearse recovery and a corrected release"
goal: "Decide when to stop and what proves the service has recovered."
status: published
check:
  prompt: "When can the incident be considered resolved?"
  answer: 0
  options:
    - ["After confirming the intended version and critical paths","The observations address the original failure."]
    - ["As soon as rollback starts","The outcome is still unknown."]
    - ["When the homepage opens","It also worked during the incident."]
---

## Independent assessment

In this simulation an approved r19 is live. The homepage works, but booking the last seat fails three times. Previously tested production release r18 used the same data model.

Record your decision, rollback eligibility, responsible person and verification steps. Then assume r18 cannot read the new data model.

## Check your work

Distinguish restoring service from repairing the source. Require evidence for an ordinary request, the last seat and a sold-out trip. Keep the exercise hypothetical.

<details><summary>Compare with a model answer</summary><p>Pause rollout, verify an available compatible release and obtain separate approval. If data has become incompatible, evaluate a forward fix before rolling back.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/rollbacks/)
