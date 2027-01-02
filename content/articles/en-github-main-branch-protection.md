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

## 5. Long-lived draft – 🔒 NEVER MERGE

If a PR is a research, planning or decision log that must never be merged, keep it as a permanent draft.

1. Select **Draft** when opening the PR (or **Convert to draft** on an existing PR). GitHub blocks merging while the PR is a draft.
2. Prefix the title with **🔒 NEVER MERGE**. Optionally add a custom label such as data-pr. These are warnings, not technical merge blocks.
3. Keep the PR in Draft, never mark it Ready or enable auto-merge.
4. Move separately approved material into a new normal PR. Close the old draft without merging if necessary.
5. If Draft is unavailable, use an Issue as the ongoing log.

GitHub permits authorized users and apps to change a draft's state. Draft alone is therefore not an irreversible barrier. Administrators can also change protection rules. For a stronger barrier, experiment in a practice repository with a dedicated PR target branch and an Active **Restrict updates** rule with no bypass. Do not use main or the draft's source branch for this purpose. This blocks other writes to the target branch too, and does not prevent retargeting the PR. Test the denial and check the changed diff before adoption. This protection is not immutable for an administrator either.

See [GitHub's Draft and Ready documentation](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/changing-the-stage-of-a-pull-request).

## 6. GitHub Pro

Personal Pro adds features such as branch protection, required reviews, Wiki and fuller insights to private repositories. It is not a Copilot subscription. Free already supports rulesets in public repositories.

[GitHub Free vs Pro – feature and cost comparison](/en/guides/github-pro) also covers Actions, Codespaces, Packages and Pages, with practical examples of when the paid plan is worthwhile.

### Sources and further reading

- [Creating rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- [Available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [GitHub App permissions](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app)
- [Secure use of GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub PAT guide](/en/guides/github-pat)
