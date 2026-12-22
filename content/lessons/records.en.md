---
lang: en
id: records
slug: record-types
title: "Choose a DNS record type"
goal: "Distinguish a service hostname from a fixed address."
status: published
check:
  prompt: "Which type points this subdomain at another hostname?"
  answer: 1
  options:
    - ["An A record","This requires an IPv4 address."]
    - ["CNAME","The target is a name."]
    - ["AAAA","This requires an IPv6 address."]
---

## Exercise

Classify three targets. Use IPv4 address 192.0.2.10, IPv6 address 2001:db8::10 and service name trail-demo.pages.dev.

Draft a record for the last target using the subdomain in the log. Omit the scheme and page path. Retain the old target for a possible reversal.

## Check your work

Identify the owner name, record type and target. Check for an accidentally repeated domain suffix. Leave live DNS untouched.

<details><summary>Compare with a model answer</summary><p>The types are A, AAAA and CNAME respectively. Here the subdomain points to a service name through a CNAME. The old target is old.example.test.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/)
