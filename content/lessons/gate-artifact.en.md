---
lang: en
id: gate-artifact
slug: package
title: "Trace one package"
goal: "Bind the preview and release request to the same build."
status: published
check:
  prompt: "The request is for r7, but both build and preview are r8. What do you do?"
  answer: 0
  options:
    - ["Stop before approval.","The preview covered a different version from the request."]
    - ["Accept because two identifiers match.","The requested version must match as well."]
    - ["Silently change the request to r8.","That would change what was being approved."]
---

## Exercise

Write down the three identifiers for the build and preview cases side by side. Define a valid candidate as a string beginning with r followed by a positive integer without leading zeros.

Replace the second TODO. Return `BLOCK package` for invalid syntax or when either built or preview differs from the candidate. Do not rebuild the package at this stage.

## Check your work

Seven original tests should now pass. Explain why three equal empty values are still unacceptable.

<details><summary>Compare with a model answer</summary><p>For a string, use /^r[1-9][0-9]*$/ and then strict comparisons. The simulation treats an identifier as one immutable package. In a real pipeline the same name might point to different content, so also compare the content digest.</p></details>
