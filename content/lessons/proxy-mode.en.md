---
lang: en
id: proxy-mode
slug: proxy-status
title: "Distinguish proxying from DNS"
goal: "Explain why a DNS result can differ from an origin address."
status: published
check:
  prompt: "Which observation demonstrates that the intended page works?"
  answer: 2
  options:
    - ["A familiar IP address","It does not verify page content."]
    - ["A record visible in a dashboard","Configuration alone cannot demonstrate the response."]
    - ["Expected content at the correct HTTPS path","It tests the relevant user journey."]
---

## Exercise

Compare two Cloudflare settings. **DNS only** resolves the record without enabling HTTP proxying through that record. **Proxied** routes supported web traffic through Cloudflare.

Draw the request path in each case. The simulated log uses DNS only. Leave settings unchanged.

## Check your work

What can you infer when a proxied name returns Cloudflare addresses? Specify the additional test you would need to demonstrate a working page.

<details><summary>Compare with a model answer</summary><p>Cloudflare addresses are expected for a proxied name. Check the HTTPS response and content under the intended hostname before declaring success.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/dns/proxy-status/)
