---
lang: en
id: routes-parse
slug: rule-format
title: "Parse supported redirect lines"
goal: "Stop on ambiguous input before evaluating routes."
status: published
check:
  prompt: "Why avoid silently skipping unfamiliar formats?"
  answer: 0
  options:
    - ["The report could falsely signal success.","Some rules would never have been examined."]
    - ["Pages forbids all wildcards.","The restriction belongs to our checker."]
    - ["Skipping a line changes the port.","The parser operates on plain text."]
---

## Exercise

Complete parse at TODO 1. The starter already skips blank lines and full-line comments. Require exactly three fields, two paths accepted by the supplied path expression and the string 301 or 302. Otherwise throw an error starting with Unsupported.

Try each example separately. External addresses, wildcards, query strings and Pages Functions are outside this checker’s scope.

```text
/old /trails 301
/old /trails
/old /* 302
/old /trails 301 extra
```

## Check your work

Classify every line. Distinguish an unsupported checker input from an error in the actual service. Keep malformed input code 2 separate from route failure code 1.

<details><summary>Compare with a model answer</summary><p>Only the first is supported. The second lacks a status, the third uses a wildcard and the last adds a field. This limited checker should reject each of those.</p></details>
