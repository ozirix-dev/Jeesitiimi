---
lang: en
id: gate-approval
slug: approval
title: "Bind approval to the candidate"
goal: "Separate passing tests from human permission to release."
status: published
check:
  prompt: "What does needs express on its own in this sketch?"
  answer: 2
  options:
    - ["Who must approve the deployment.","Reviewers are defined through environment rules."]
    - ["The authenticity of the package.","A job dependency does not compare package contents."]
    - ["Which earlier job is required.","The dependency controls execution order."]
---

## Exercise

Replace the third TODO. If approved differs from the candidate, return `BLOCK approval` before considering the post-deployment signal. Inspect both changes in the order case.

Sketch an equivalent GitHub Actions workflow on paper. Use separate jobs for tests, preview and deployment. Mark dependencies and the point where environment approval is required. Keep this simulation disconnected from any real environment.

## Check your work

Nine cases should pass. Explain why order must not request a rollback. Distinguish job dependencies from approval.

<details><summary>Compare with a model answer</summary><p>Preview depends on tests and deployment depends on preview. GitHub Actions uses needs for job dependencies. Configure approval for the deployment environment separately. No rollout occurred without approval, so ignore the later signal.</p></details>

[Reference · docs.github.com](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
