---
lang: en
id: recover
slug: final-task
title: "Trace an error and publish a fix"
goal: "Identify how far an edit travelled and correct the practice page."
status: published
check: {"prompt":"You rolled back a deployment. The wrong time is still on main. What remains to be done?","answer":2,"options":[["Wait for the browser to refresh","Refreshing the page does not change the source files."],["Finish once the live page looks right","The next deployment could bring back the error because the source is still wrong."],["Correct the source and verify the new deployment","Review and merge the fix into main. Compare the next deployment with the corrected version."]]}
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

## Apply it on a maintenance shift

An organiser reports an incorrect start time. The intended time is **11**. This fictional case works without service accounts.

- The saved file shows 11. The command git diff HEAD shows no changes.
- The latest local main commit is **b72ac41**, showing 11.
- GitHub’s main has the same ID **b72ac41**.
- The latest successful production deployment is **a31df62**, showing 10. The newer deployment failed because index.html was missing from the selected directory.

Write three sentences for the next maintainer. Explain the last place the change is visible, the next check and how you would verify the fix. Leave real site settings unchanged.

<details><summary>Compare your handover with an example</summary><p>GitHub’s main has the right time in b72ac41, but production is still running a31df62. I will compare the failed deployment’s output directory with the location of index.html in that source version. After the fix I will check the successful production deployment ID and open the live page in another browser session to confirm it shows 11.</p></details>

**Change one fact.** If GitHub’s main shows a31df62 instead, what would you check first?

<details><summary>Check your reasoning</summary><p>Check which remote and branch received the change and whether the request was merged. The local commit is the last confirmed point. You have too little evidence to diagnose a production problem yet.</p></details>
