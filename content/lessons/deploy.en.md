---
lang: en
id: deploy
slug: update
title: "Follow an update to production"
goal: "Tell a merged change on GitHub apart from a finished deployment."
status: published
check: {"prompt":"GitHub’s main has the new time. The public page still shows the old one. What comes next?","answer":0,"options":[["Compare the production deployment ID with main","Check the deployment status and address. The preview and production site may show different versions."],["Repeat the edit","The change is already on main. Another commit could make diagnosis harder."],["Check only the preview address","A branch preview shows a trial version. You also need the production details."]]}
---

## Merge the reviewed change

Work only in your practice project. Confirm the repository and target branch. Wait if a check is running or blocked.

1. Choose **Merge pull request** and confirm the reviewed change.
2. Find the latest commit identifier on main. In Cloudflare, open **Deployments** and locate the matching production deployment.
3. After success, visit the regular pages.dev address. Check the time in the paragraph. Compare preview and production addresses.

## Update your local copy

With no pending edits, return to main and accept only a fast-forward update.

```powershell
git switch main
git pull --ff-only
git log -1 --oneline
```

## Check your work

Local main matches GitHub and the public site shows your new paragraph.

<details><summary>Need a hint?</summary><p>A deployment may still be queued after the merge.</p></details>

<details><summary>Show the solution</summary><p>Check the last successful production commit and URL. If the pull stops, investigate before continuing. Do not force the update.</p></details>
