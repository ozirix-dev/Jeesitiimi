---
lang: en
id: github
slug: github
title: "Send the project to GitHub"
goal: "Identify the same commit locally and on GitHub."
status: published
check: {"prompt":"GitHub shows the old heading. How can you check what reached GitHub?","answer":0,"options":[["Compare the branch and latest commit ID","Compare main on GitHub with your local main. Your working file could still be newer."],["Check only the repository name","A repository can contain many branches and versions."],["Open Cloudflare settings","First find out whether the intended change made it to GitHub."]]}
---

## Create an empty repository

Sign in to GitHub. Select **New repository**, your own account and a new name such as retkivihko-demo. Choose **Private**. Skip the README, licence and .gitignore. The deployed website can still be public.

Create the repository. Copy its HTTPS URL. Run the following in PowerShell in the practice folder. When prompted, paste the URL without passwords or tokens.

```powershell
$url = Read-Host "GitHub HTTPS URL"
git remote add origin $url
git remote -v
```

Verify the owner and repository name. If correct, push main and complete the browser sign-in if prompted.

```powershell
git push -u origin main
git log -1 --oneline
```

Refresh **Code** on GitHub. See [GitHub’s instructions for local projects](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).

## Check your work

GitHub lists index.html and the beginning of the commit identifier matches your local output.

<details><summary>Need a hint?</summary><p>Check the selected branch and the remote address.</p></details>

<details><summary>Show the solution</summary><p>If origin already exists, inspect git remote -v before doing anything else. If there are existing commits on GitHub, use a new empty practice repository. Avoid force pushing.</p></details>

## GitHub Free or Pro?

GitHub Free is enough for this exercise. If you later need private repository main protection and required reviews, see the [GitHub Pro comparison](/en/guides/github-pro) and [main branch protection guide](/en/guides/github-main-branch-protection).
