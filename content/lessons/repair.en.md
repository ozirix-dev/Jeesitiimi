---
lang: en
id: repair
slug: final-task
title: "Repair a link and test your skills"
goal: "Restore a working link while keeping another intentional edit."
status: published
---

## Break only your example link

Change href to **#puuttuu**. Add a sentence to the paragraph. Save and click the link in your browser. Compare the end of the address with the heading id.

## Find the working version

Read the committed version without overwriting the working file.

```powershell
git show HEAD:index.html
```

Fix only the link in the editor. Keep the extra sentence and check the difference.

```powershell
git diff -- index.html
```

When only your new sentence is in the diff, commit the file.

```powershell
git add -- index.html
git commit -m "Add trail note"
```

## Final task

Create **retki.html** with a new heading and an internal link. Open and edit it. Commit just this new file and find the change in your history. Keep personal details out of the example.

## Check your work

The link works, your sentence remains and you can identify the first version of the new file. You can finish here.

<details><summary>Need a hint?</summary><p>Compare href with id and check which editor tab is active.</p></details>

<details><summary>Show the solution</summary><p>Use href=&quot;#kohde&quot; with id=&quot;kohde&quot;. Run git add -- retki.html and git diff --cached before committing. Inspect the result with git show --stat -1.</p></details>
