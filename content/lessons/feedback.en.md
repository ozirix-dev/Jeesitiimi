---
lang: en
id: feedback
slug: feedback
title: "Request a focused fix"
goal: "Explain a finding so the author can reproduce the problem and verify the correction."
status: published
check:
  prompt: "Which issue requires a fix before approval in this exercise?"
  answer: 1
  options:
    - ["I prefer a shorter word","A preference alone does not break the agreed conditions."]
    - ["The new link fails to reach the heading","This is a reproducible problem for readers."]
    - ["The author used a different editor","The editor choice makes no difference to this result."]
---

## Comment on the right line

Address the changed link in index.html. Write three brief sentences covering your observation, the effect on a reader and a way to verify a fix. Avoid speculating about the author’s intentions.

## Choose a review outcome

On GitHub **Comment** leaves feedback, **Request changes** asks for revisions and **Approve** signals acceptance. Whether a change request blocks merging depends on permissions and project rules. See [review outcomes](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews).

Choose an outcome for **a42c101**, where the link points to a missing target. Separate that functional problem from stylistic preferences.

## Check your feedback

Could another person make the fix without asking what you meant? Leave the practice comment off GitHub.

<details><summary>Compare with a model answer</summary><p>Request changes. The new href is #reitti but the heading’s id is kohde. Readers cannot reach the heading through the link. Restore #kohde, retain the new label and try the link and the shared address separately.</p></details>
