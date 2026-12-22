---
lang: en
id: restore-time
slug: objectives
title: "Measure downtime and data loss"
goal: "Compare recovery against two agreed service objectives."
status: published
check:
  prompt: "How long were writes unavailable in this drill?"
  answer: 2
  options:
    - ["Six minutes.","That is the time spent after detection."]
    - ["Twelve minutes.","The backup predates the freeze."]
    - ["Eight minutes.","Start measuring at 09:14."]
---

## Exercise

For this drill allow up to two minutes of data loss (RPO) and ten minutes of downtime (RTO). Downtime begins when writes stop and ends here when verification passes. First find the age of the backup at the freeze. Then calculate total downtime and the time actually spent on recovery separately.

Compare recovered bookings with all confirmed events. Explain which objective replay helps meet.

## Check your work

Distinguish a four-minute-old backup from actual loss. In this closed example you know every accepted write.

<details><summary>Compare with a model answer</summary><p>Downtime lasts eight minutes, from 09:14 to 09:22. Recovery work takes six minutes. The backup alone omits C and D. Replaying the complete journal leaves no lost bookings, so both drill objectives are met.</p></details>
