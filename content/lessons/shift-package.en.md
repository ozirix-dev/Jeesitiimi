---
lang: en
id: shift-package
slug: package
title: "Package the tested Git revision"
goal: "Connect source review, API checks and verification of a local archive."
status: published
check:
  prompt: "What could pass the API checks while breaking the browser workflow?"
  answer: 0
  options:
    - ["A constant version inside payload","The API test constructs its own requests."]
    - ["A missing SQL version check","Stale edit detects this fault."]
    - ["Accepting invalid requests","Input contract covers malformed values."]
---

## Exercise

Stop the practice service. Before committing the fixes run **python shifts.py --package**. Even with passing tests, a working file that differs from HEAD must prevent packaging. Then run the commands below individually, reviewing changes and results as you go.

The package command repeats API tests, reads one file from a Git archive and compares it with the tested file allowing for line endings. Other working files stay outside the archive. The name ends with the first 12 characters of the Git revision.

```powershell
git diff -- shifts.py
python shifts.py --test
git add shifts.py
git diff --cached -- shifts.py
git commit -m "Reject obsolete shift versions and refresh the view"
git rev-parse HEAD
python shifts.py --package
```

## Check your work

Extract the ZIP into a new folder. Run the tests from the extracted copy and repeat the two-tab scenario. Record the full revision and archive name. Distinguish browser evidence from automated results. Keep the package local.

<details><summary>Compare with a model answer</summary><p>An existing package with the same name stops output. Inspect it before proceeding. PASS alone does not establish that an archive was created. Verify the exit status and ZIP file too.</p></details>

[Reference · git-scm.com](https://git-scm.com/docs/git-archive)
