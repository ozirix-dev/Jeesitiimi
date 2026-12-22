---
lang: en
id: loan-package
slug: test-package
title: "Deliver a separately tested archive"
goal: "Check that an extracted application matches the reviewed Git revision."
status: published
check:
  prompt: "Why try the extracted package?"
  answer: 1
  options:
    - ["Packaging transfers loans to a server.","The file contains no records from previous runs."]
    - ["It tests the delivered file in its own directory.","Other files in the working directory cannot mask omissions."]
    - ["The ZIP creates a new Git commit.","Packaging reads an existing revision."]
---

## Exercise

Stop the server. With passing tests and uncommitted changes, verify that **python loans.py --package** stops on the difference from HEAD. Review the commands below one at a time. Include only the exercise file in the commit.

Packaging checks the API, reads one file from the Git archive and compares its contents with the tested source after normalising line endings. Extract the resulting archive into a new folder. Start the extracted application and repeat the two-lamp rejection and one-lamp success.

```powershell
git diff -- loans.py
python loans.py --test
git add loans.py
git diff --cached -- loans.py
git commit -m "Issue tents and lamps in one transaction"
git rev-parse HEAD
python loans.py --package
```

## Check your work

Record the full revision, ZIP filename, command exit codes and browser observations. Document what would happen to existing loans after a restart. Keep the archive local.

<details><summary>Compare with a model answer</summary><p>The filename includes the first 12 revision characters. Existing archives are preserved. The archive contains the application. Each start recreates the practice inventory in memory.</p></details>

[Reference · git-scm.com](https://git-scm.com/docs/git-archive)
