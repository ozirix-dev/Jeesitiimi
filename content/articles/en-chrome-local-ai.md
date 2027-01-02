---
title: "Control local AI model downloads in Chrome on Windows"
excerpt: "An advanced guide to checking the Chrome policy for local generative models."
original: chrome-paikallinen-ai-malli-pois-windowsissa
slug: chrome-local-ai
publishedAt: "2026-05-06"
author: Jeesitiimi
status: published
tags: [Windows]
---

This short guide covers the policy, its effects and how to undo your own change. For a step-by-step walkthrough with commands, see the [Finnish guide](/articles/chrome-paikallinen-ai-malli-pois-windowsissa).

## Before changing anything

This machine-wide policy requires administrator rights. On managed devices, contact your administrator. The [Chromium policy definition](https://chromium.googlesource.com/chromium/src/+/HEAD/components/policy/resources/templates/policy_definitions/GenerativeAI/GenAILocalFoundationalModelSettings.yaml) states that disabling local models also cancels active downloads and removes downloaded models covered by the policy. Stop if you need them.

## Check the policy

On your own computer, check chrome://policy/ for GenAILocalFoundationalModelSettings. If it is already set, do not overwrite it. An administrator can set the Windows Chrome policy of that name to DWORD 1 under HKLM\\SOFTWARE\\Policies\\Google\\Chrome. This controls local generative models, not all online AI features.

## Verify and reverse

Reload policies. Look for value 1 and status OK. Avoid manually removing profile directories. If you created the policy yourself and it has not changed since, remove only that new value to return to the previous unset state. Check the policy list again. Previously downloaded files are not restored by undoing the policy.
