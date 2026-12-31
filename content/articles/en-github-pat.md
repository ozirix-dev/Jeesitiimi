---
title: "GitHub personal access token – creation and use"
excerpt: "Create a restricted GitHub token and protect credentials."
slug: github-pat
original: github-pat
publishedAt: "2026-12-31"
status: published
author: Jeesitiimi
tags: [Cloud, GitHub]
---

## When to use a token

Prefer GitHub CLI browser login for ordinary development. A PAT is a password-like credential for limited Git or API access. Consider a GitHub App for long-lived organisation integrations.

## Create a fine-grained token

1. Open the [GitHub token form](https://github.com/settings/personal-access-tokens/new).
2. Give it a descriptive name and short expiry, such as 30 days.
3. Choose the correct resource owner and Only select repositories. Select only required repositories.
4. Set Contents to Read-only for reading or Read and write for pushing. Add Pull requests or Issues permissions only when needed. Avoid administration permissions by default. Organisation approval may be required.
5. Generate and store the token in an approved password vault. Never put it in chat, URLs, shell history or repositories.

## Safe use

For a single GitHub CLI command in Bash:

```bash
(
  set +x
  read -rsp 'GitHub token: ' GH_TOKEN
  printf '\n'
  export GH_TOKEN
  gh api user --jq .login
)
```

The input is hidden and does not enter command history. The variable is scoped to the subshell. Avoid shared or untrusted machines. GitHub CLI recommends GH_TOKEN for fine-grained tokens; browser login is often simpler for ordinary Git work. Never print the token.

## Troubleshooting and revocation

401: check expiry and credential. 403 or 404: check repository, owner, permissions and organisation approval. Do not blindly broaden access. If exposed, revoke the token immediately in GitHub settings and replace it if needed. Review activity logs.

[Official GitHub documentation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens). [Cloud Shell guide](/en/articles/google-cloud-shell).
