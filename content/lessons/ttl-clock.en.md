---
lang: en
id: ttl-clock
slug: cache-window
title: "Calculate the cache window"
goal: "Use timestamps to explain two different DNS answers."
status: published
check:
  prompt: "When does the old entry expire under this assumption?"
  answer: 1
  options:
    - ["10:05 UTC","That applies the new lifetime to the change time."]
    - ["10:08 UTC","Add ten minutes to the original cache time."]
    - ["10:10 UTC","The cache clock started before the change."]
---

## Exercise

Resolver A cached the old answer at 09:58 UTC with a TTL of 600 seconds. The record changed at 10:00. New answers have a TTL of 300 seconds. Calculate the normal expiry time of the old answer.

Explain the difference observed at 10:03. Assume the cache honours the received TTL exactly.

## Check your work

Why does the new 300-second value fail to shorten an existing cached answer retroactively? Real caches may follow different local policies.

<details><summary>Compare with a model answer</summary><p>Six hundred seconds is ten minutes. A may retain the old answer until 10:08. At 10:03 it has five minutes left.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/)
