---
lang: en
id: dns-incident
slug: incident
title: "Investigate a broken release from a log"
goal: "Justify a recovery decision while preserving working DNS settings."
status: published
check:
  prompt: "Why avoid another immediate DNS change?"
  answer: 2
  options:
    - ["A 404 proves a TTL problem.","An HTTP response does not measure cache age."]
    - ["The root is enough for acceptance.","The shared deep link must work too."]
    - ["The direct Pages path also fails.","The symptom occurs independently of the custom name."]
---

## Independent assessment

Read the final two timed observations. Identify the last working layer and first failing check. Decide what to inspect in release 19. Write a short incident update and a retest requirement.

Change one assumption. What if only the custom hostname failed and the direct Pages path worked?

## Check your work

Separate the observed 404 from the hypothesis of a missing file. Check availability, prior success and rollback approval for release 18. Do not execute a rollback.

<details><summary>Compare with a model answer</summary><p>Both /trail addresses fail. Inspect the deployed files and routing. If only the custom host fails, compare its association and host-specific rules. Retest the root and deep link.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/rollbacks/)
