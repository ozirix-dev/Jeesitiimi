---
lang: en
id: recover
slug: final-task
title: "Trace an error and publish a fix"
goal: "Identify how far an edit travelled and correct the practice page."
status: published
---

## Practise locally

Change the meeting time to 100 by mistake. Save only in the editor. Compare the local and public pages. Work out why they differ.

```powershell
git status -sb
git diff -- index.html
git show HEAD:index.html
```

Restore the correct time in the editor using the committed version. Check that the diff is clean. Keep this deliberate mistake off the public site.

## Final task

Add a new fictional meeting place. Create a branch, review your change, open a pull request, merge and verify the deployment. Note what you observed at each stage: local file, Git commit, GitHub main and the published website.

If you published incorrect text, submit a corrective change using the same checks. A [Cloudflare rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/) is separate and does not correct your source files.

## Check your work

A second browser session shows the new meeting place. You can identify the last stage at which the wrong time appeared.

<details><summary>Need a hint?</summary><p>Compare the file with Git, then the target branch with the production deployment.</p></details>

<details><summary>Show the solution</summary><p>Saving only changed the local file. Repeat the update on a new branch. If GitHub is current but production is stale, check the deployment status and selected branch before making more changes.</p></details>
