---
title: "GitHub – protect main and keep AI agents on working branches"
excerpt: "Create two rulesets, separate agent credentials and test merge permissions in a dedicated repository."
slug: github-main-branch-protection
original: github-main-branch-protection
publishedAt: "2027-01-01"
status: published
author: Jeesitiimi
# ChatGPT (pilvi) · main-protection-20270101 · alkuperäinen luonnos
tags: [GitHub, Security]
---

## Technical protection in GitHub

An AI agent can make changes, test and open pull requests (PRs).
You can reserve the right to merge changes into main for the owner.
An instruction given to an agent alone is not an access-control boundary.

A ruleset controls what people and apps can do to the branches it targets.
Check the [rulesets documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
for availability on your plan. Private repositories generally require
GitHub Pro, Team or Enterprise Cloud.

## 1. Separate owner and agent credentials

GitHub identifies the account or app that sent the request.
If an agent uses an owner's GitHub CLI, VS Code, SSH or OAuth credential,
the service may treat that action as the owner's action.

Keep owner authentication outside the agent's execution environment.
Use a distinct non-admin identity or a scoped GitHub App installation
token for the agent. Limit writes to contents and pull requests as needed.
Do not grant Administration: write or ruleset bypass to agents.
Do not store owner credentials in workflow secrets. Review app repository
access as well as OAuth and SSH authorizations. Check the credentials that
workflows and self-hosted runners can access. Ensure that changes an agent
makes to a workflow cannot exercise the owner's privileges.

## 2. Create two rulesets in a practice repository

First create a private test repository containing only synthetic data.
Check that main exists and that the owner can still edit settings with
their own account. Record the original settings for recovery.

1. Open the repository **Settings** and find **Rulesets**. Choose **New ruleset → New branch ruleset**.
2. Name the ruleset. Under **Target branches**, select **Add a target**. Match the exact branch name `main`. Use the default branch option only if main is the default.
3. Save the first ruleset in the table. Repeat for the second. Confirm the target and **Active** status for both.

| Ruleset | Settings |
| --- | --- |
| Main-integrity | Active, require a pull request, block force pushes, restrict deletions. Empty bypass list. |
| Owner-only-merge | Active, restrict updates. Repository admin only, for pull requests only. |

**Why two rulesets?** A bypass applies to the whole ruleset. The admin
can bypass the update restriction through a PR. The first ruleset still
requires a PR and enforces its checks for the admin.

**Repository admin includes every repository administrator.** With two
admins, both can merge. For one owner to have exclusive control, only that
owner may have the bypass and no one else may change the rules or use the
owner's credentials. Stop the rollout if you cannot enforce this boundary.
Disable auto-merge if only the owner should initiate merges.

In the first ruleset, choose review requirements, stale approval dismissal,
conversation resolution and required continuous integration (CI) checks. Do not require
a nonexistent check or a review that a sole owner's PR cannot receive.
Test before production use.

## 3. Verify with real identities

Use a separate practice repository and credentials scoped to it. Check
each agent separately. First confirm that the same identity can write to a
working branch. Otherwise a denial could simply mean it lacks write access.
Test merging with an open, non-draft PR that meets every other requirement.
Check that a denial comes from the intended rule on main.

| Test | Expected |
| --- | --- |
| Agent creates branch, commit and draft PR | Allowed |
| Agent attempts direct main push or API write | Blocked |
| Agent attempts merge of a test ready PR | Blocked |
| Force pushes and deletion of main in the ruleset | Blocked |
| Agent permission to change a rule | Blocked |
| Owner merges a reviewed PR | Allowed |
| Owner attempts direct main push | Blocked |

Record the actor's role, tested revision, expected and actual result and
reason for denial. Inspect deletion and admin permissions without destructive tests.
The agent merge test is essential. If it succeeds, do not mark the
protection complete. Check the actor on the GitHub event, the
authentication path and the bypass role. Separate identities and
retest. A configuration screen alone does not prove enforcement.

## 4. Rollout

Once all tests pass, enable the integrity and update restrictions in
the production repository with owner approval. Check that normal branch
and PR work, CI and the owner's recovery route still work. Keep secrets
separate and repeat tests when access changes.

### Sources and further reading

- [Creating rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- [Available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [GitHub App permissions](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app)
- [Secure use of GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub PAT guide](/en/guides/github-pat)
