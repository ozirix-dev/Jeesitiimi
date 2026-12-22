---
lang: en
id: prepare
slug: prepare
title: "Choose your starting point"
goal: "Bring your practice project or use a clean example without completing the first course."
status: published
check: {"prompt":"An earlier version contains your phone number. The current file does not. What now?","answer":1,"options":[["Push the current branch as it is","Earlier commits may travel with the branch. Pause before pushing."],["Start with the clean example in a separate folder","Check the new history and file list before pushing. The old project stays on your computer."],["Rename the folder","A folder name does not change the Git history inside it."]]}
---

## What you need

Use Git, a text editor, a browser and permission to use GitHub and Cloudflare. Use a separate practice project. Both the site and previews may be public. Paid options are unnecessary. If you cannot publish yet, do the local part and return later.

## Starting here

Install [Git](https://git-scm.com/install/windows) and [VS Code](https://code.visualstudio.com/docs/setup/windows) if needed. Open a new empty folder in VS Code. Save the downloaded **index.html** here or create a file with that name and copy the example below. Check the extension and open it in a browser. Edit the h1 heading, save and refresh. Can you see your change? Both courses use the same Finnish trail journal.

```html
<!doctype html>
<html lang="fi">
<meta charset="utf-8">
<title>Retkivihko</title>
<h1>Retkivihko</h1>
<p>Polku alkaa sillalta.</p>
</html>
```

Open PowerShell in this folder. Run **git rev-parse --show-toplevel**. Only proceed with the following commands when Git reports that you are outside a repository. They create local history for the example file.

```powershell
git init -b main
git config --local user.name "Demo"
git config --local user.email "demo@example.invalid"
git add -- index.html
git commit -m "First page"
```

<h2 id="existing">Using your existing practice page</h2>

Skip initialisation if you have a repository. Everyone should now check the branch, remotes, history and file list.

```powershell
git status -sb
git remote -v
git log --all --stat
git ls-files
```

Review previous changes and authors with **git log --all -p**. Press q to exit. If the history includes private material, an existing remote is configured or you are unsure, start with a clean copy of the example instead.

## Check your work

You are on main, have no remotes and can find index.html in Git. You know what will be public.

<details><summary>Need a hint?</summary><p>Files in the folder may differ from those in Git.</p></details>

<details><summary>Show the solution</summary><p>Compare git ls-files with the folder. Avoid adding unrelated files. A file you previously removed can remain in history.</p></details>
