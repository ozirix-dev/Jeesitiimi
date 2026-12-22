---
lang: en
id: dns-map
slug: name-resolution
title: "Map the request path"
goal: "Separate name resolution, secure transport and page routing."
status: published
check:
  prompt: "Which part belongs in a DNS lookup?"
  answer: 0
  options:
    - ["trips.example.test","This is the host in the example."]
    - ["The path /trail","The web service processes the path."]
    - ["The scheme https","This selects a protocol."]
---

## Exercise

Open **zone.txt**, a simulated log. Treat every name as an example. Work offline without sending queries or changing settings. Sketch the browser, DNS resolver and destination. Mark the hostname, TLS certificate and HTTP path separately.

In https://trips.example.test/trail, identify which part DNS uses.

## Check your work

What happens to the hostname if the path changes to /map? Find a log entry distinguishing two paths on the same host.

<details><summary>Compare with a model answer</summary><p>The hostname remains trips.example.test. At 10:09 the root works while /trail returns 404.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/)
