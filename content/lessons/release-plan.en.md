---
lang: en
id: release-plan
slug: release-handoff
title: "Decide whether to hand over the build"
goal: "Make a traceable decision and practise recovery without touching production."
status: published
check:
  prompt: "What blocks release despite passing source tests?"
  answer: 1
  options:
    - ["The archive has a short name.","Name length does not establish contents."]
    - ["The package comes from a different revision.","Test evidence cannot transfer to another version."]
    - ["A reviewer opened the file locally.","That is a useful package check."]
---

## Exercise

Assume B was reviewed but the package came from A. Record your decision and reasoning. Then use Git to package the reviewed revision locally. Choose a fresh filename if the destination exists. Inspect the archive and test an extracted copy separately.

Identify an owner and last approved recovery version. If none is verified, record a release block. The faulty baseline cannot be assumed suitable.

```bash
git rev-parse HEAD
git archive --format=zip --output=guide.zip HEAD expedition.html
```

## Check your work

Provide a separate note with the source revision, acceptance results and recovery trial. State what stops the release and how to verify recovery.

<details><summary>Compare with a model answer</summary><p>Reject A because of the mismatch. B needs its own package check. Rehearse recovery with a separate known working copy and repeat the bookmark and four-seat checks.</p></details>
