---
lang: en
id: domain-plan
slug: pages-domain
title: "Plan a Pages subdomain change"
goal: "Separate the Pages association from the DNS update."
status: published
check:
  prompt: "Which check should stop the planned switch?"
  answer: 0
  options:
    - ["The direct Pages path already fails.","The intended destination needs attention first."]
    - ["The previous record is documented.","This helps recovery planning."]
    - ["The team has named an owner.","Ownership supports the change."]
---

## Exercise

Draft a fictional Cloudflare Pages change using a subdomain managed by an external DNS provider. Record the old target, owner and working baseline. Plan to add the domain to the Pages project before setting the indicated CNAME.

Define a condition that would stop the change. Keep live dashboards closed.

## Check your work

Include the direct Pages address, activation status, certificate, root and a known deep link. Define the reversal decision before making changes.

<details><summary>Compare with a model answer</summary><p>A CNAME alone does not associate the hostname with the Pages project. Fix a broken direct target first. Allow for both old and new cached answers during reversal.</p></details>

[Reference · developers.cloudflare.com](https://developers.cloudflare.com/pages/configuration/custom-domains/)
