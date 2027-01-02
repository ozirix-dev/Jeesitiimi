---
lang: en
id: repair
slug: final-task
title: "Repair a link and test your skills"
goal: "Restore a working link while keeping another intentional edit."
status: published
check: {"prompt":"You broke the link and added a sentence. How can you restore only the link?","answer":0,"options":[["Compare with the last commit and fix href","Run git diff. Once the new sentence is the only change, test the link again in the browser."],["Replace the whole file with the old version","That would lose the new sentence. Take only the piece you need."],["Change the visible link text","The text does not set the destination. Compare href with the target heading’s id."]]}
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

## Apply it in a code review

A teammate asks you to review a wording change. Only the link text should change. The target heading still has the id **kohde**. The original label **Katso kohde** means “View destination”. The new label **Avaa reittikuvaus** means “Open route description”.

```diff
-<a href="#kohde">Katso kohde</a>
+<a href="#retki">Avaa reittikuvaus</a>
```

Write two sentences for your teammate. Identify the unintended change and suggest a test covering both the wording and the link destination.

<details><summary>Compare your review with an example</summary><p>The wording is correct, but href also changed to #retki and that target is missing. Keep the new text, restore href to #kohde and verify in the browser that Avaa reittikuvaus takes you to the intended heading.</p></details>

**Change one fact.** What if your teammate also changed the target heading’s id to retki?

<details><summary>Check your reasoning</summary><p>The new link may now work. The extra change goes beyond the request and existing #kohde links could break. Ask why the id needs changing before approving.</p></details>
