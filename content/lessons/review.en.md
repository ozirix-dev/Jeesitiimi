---
lang: en
id: review
slug: review
title: "Review a change on a branch"
goal: "Prepare an update and inspect it before merging."
status: published
check: {"prompt":"An unexpected second file appears in your pull request. What do you do before merging?","answer":1,"options":[["Approve if the preview looks right","The page may never use the extra file. Check every changed file."],["Check the branches and inspect the file","Confirm main is the target and understand the extra change before going further."],["Rename the pull request","Renaming a request does not change which files are included."]]}
---

## Separate practice from production

Check **git status -sb**. Start from an up-to-date main with no pending changes to tracked files. Create a branch.

```powershell
git switch -c trail-note
```

Add the paragraph **Retki alkaa kello 10.** (The trip starts at 10.) inside the page using a p element. Save and inspect it locally. Run **git diff -- index.html**. If the change looks right, push the branch.

```powershell
git add -- index.html
git commit -m "Add meeting time"
git push -u origin trail-note
```

On GitHub choose **Compare & pull request**. Select main as base and trail-note as compare. Describe the change and how you tested it. Create the pull request and inspect **Files changed**. [Preview links](https://developers.cloudflare.com/pages/configuration/preview-deployments/) can be public.

## Check your work

The comparison shows the new paragraph while main still contains the original text.

<details><summary>Need a hint?</summary><p>Check both branch names before merging.</p></details>

<details><summary>Show the solution</summary><p>Stop if unrelated files are included. Check the selected branches and correct your example with a new commit on the same branch.</p></details>
