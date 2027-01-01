---
title: "GitHub – protect main and keep AI agents on working branches"
excerpt: "Create two rulesets, separate agent credentials and test merge permissions in a dedicated repository."
slug: github-main-branch-protection
original: github-main-branch-protection
publishedAt: "2027-01-01"
status: published
author: Jeesitiimi
tags: [GitHub, Security]
---

Author · ChatGPT (cloud) · main-protection-20270101 · guide writer

## Technical protection in GitHub

An AI agent can make changes, test and open pull requests (PRs).
Merging the main branch can be restricted to a separate actor.
An instruction given to an agent alone is not an access-control boundary.

Check the [rulesets documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
for availability on your plan. Private repositories generally require
GitHub Pro, Team or Enterprise Cloud.

## 1. Separate owner and agent credentials

GitHub identifies the user or app, not the human at the keyboard.
If an agent uses an owner's GitHub CLI, VS Code, SSH or OAuth credential,
the service may treat that action as the owner's action.

Keep owner authentication outside the agent's execution environment.
Use a distinct non-admin identity or a scoped GitHub App installation
token for the agent. Limit writes to contents and pull requests as needed.
Do not grant Administration: write or ruleset bypass to agents.
Do not store owner credentials in workflow secrets. Review app repository
access as well as OAuth and SSH authorizations.

## 2. Create two rulesets in a practice repository

First create a private test repository containing only synthetic data.
Open Settings → Rulesets → New branch ruleset.
Target both rulesets at the test repository's main branch.

| Ruleset | Settings |
| --- | --- |
| Main-integrity | Active, require a pull request, block force pushes, restrict deletions. Empty bypass list. |
| Owner-only-merge | Active, restrict updates. Repository admin only, for pull requests only. |

The latter bypass works as intended only when admins are the intended
humans and no agent can use their identity. Keep integrity gates in
the rule with no bypass. Rulesets operate together. Disable auto-merge
if only the owner should initiate merges.

Choose appropriate review requirements, stale approval dismissal,
conversation resolution and trusted required CI checks. Do not require
a nonexistent check or a review that a sole owner's PR cannot receive.
Test before production use.

## 3. Verify with real identities

Run these experiments only in a synthetic repository. Do not probe
forbidden writes in production. Test each real agent credential.

| Test | Expected |
| --- | --- |
| Agent creates branch, commit and draft PR | Allowed |
| Agent attempts direct main push or API write | Blocked |
| Agent attempts merge of a test ready PR | Blocked |
| Agent attempts force push or deletion | Blocked |
| Agent attempts to change a rule | Blocked |
| Owner merges a reviewed PR | Allowed |
| Owner attempts direct main push | Blocked |

The agent merge test is essential. If it succeeds, do not mark the
protection complete. Check the actor on the GitHub event, the
authentication path and the bypass role. Separate identities and
retest. A configuration screen alone does not prove enforcement.

## 4. Rollout

Once all tests pass, enable the integrity and update restrictions in
the production repository with owner approval. Check that normal branch
and PR work, CI and the owner's recovery route still work. Keep secrets
separate and repeat tests when access changes.

### Official sources

- [Creating rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- [Available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [GitHub App permissions](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app)
- [GitHub PAT guide](/en/guides/github-pat)
