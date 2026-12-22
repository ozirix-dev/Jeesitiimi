---
lang: en
id: inventory-demo
slug: hidden-file
title: "Prove the audit detects a hidden difference"
goal: "Deliver a reproducible test that exposes an incomplete file listing."
status: published
check:
  prompt: "What isolates the file enumeration behaviour?"
  answer: 2
  options:
    - ["Changing the script and the files at once.","This leaves the cause uncertain."]
    - ["Running only SelfTest.","It bypasses the filesystem."]
    - ["Removing Force alone changes the outcome.","All other conditions remain the same."]
---

## Independent assessment

Make two new copies of baseline. Verify they match. In one copy create a new file named [draft].txt using a literal path. Mark it hidden in Windows file properties.

Compare the copies both ways and capture the commands, output and codes. Repeat using a script copy with only Force removed. Deliver the working version and explain the limits of your experiment.

## Check your work

Expect EXTRA one way and MISSING the other. Both difference runs should exit with 1. Compare these with the result without Force. Document the treatment of subfolders.

<details><summary>Compare with a model answer</summary><p>Excluding hidden entries makes the listings look identical. SelfTest compares prepared indexes, so it cannot detect this listing error by itself. Preserve the original fixtures.</p></details>
