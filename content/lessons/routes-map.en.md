---
lang: en
id: routes-map
slug: sources
title: "Reject conflicting rule sources"
goal: "Build a map without losing duplicate definitions."
status: published
check:
  prompt: "What is the key in this map?"
  answer: 1
  options:
    - ["The new destination path","Multiple sources can share a destination."]
    - ["The old source path","Each source may have one outgoing rule."]
    - ["The response status","Many rules share the same status."]
---

## Exercise

Complete TODO 2. Check rules.has(from) before writing an entry. If the source already exists, throw an error starting with Duplicate. Otherwise store an object containing to and code under the source key.

In a copy add a second /walk rule with a different target. Then try two sources pointing to the same page. Retain the status code too.

## Check your work

A repeated source must stop the check. Two old addresses may share a new destination. Return to the original input before continuing.

<details><summary>Compare with a model answer</summary><p>Map.set would replace the existing value under the same key. Check first. Our contract rejects even identical duplicate lines.</p></details>
