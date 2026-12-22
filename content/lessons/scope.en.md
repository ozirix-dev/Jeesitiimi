---
lang: en
id: scope
slug: scope
title: "Define the scope of a review"
goal: "Identify the target branch, revision and acceptance criteria before reading the code."
status: published
check:
  prompt: "Why record the ID a42c101?"
  answer: 2
  options:
    - ["It identifies who approved the change","It identifies a commit. It contains no review decision."]
    - ["It sets the destination branch","The base selection determines the destination."]
    - ["It ties a finding to the revision reviewed","A pull request can receive new commits later."]
---

## You receive pull request 42

This simulation asks you to review a walking trip page. It needs no GitHub account. Keep your feedback in the exercise.

- The **base** branch is main. This is the intended destination.
- The **head** branch is link-label. Its latest commit is **a42c101**.
- The author wants to change the Finnish label from *Katso kohde* (View destination) to *Avaa reitti* (Open route).
- The shared address **#kohde** and the target heading must stay intact. Other files are outside scope.

## Write the acceptance criteria

List three observations you would require for approval. Also name the file you expect to see. This example uses a single index.html file.

[GitHub’s branch comparison](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-comparing-branches-in-pull-requests) helps you distinguish the proposed changes from the current target branch.

## Check the scope

Which branch should receive a correction before the merge?

<details><summary>Compare with a model answer</summary><p>The label reads Avaa reitti, clicking goes to the original heading and the shared #kohde address still works. Only index.html should change. Add the fix on link-label.</p></details>
