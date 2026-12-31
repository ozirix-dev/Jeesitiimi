---
title: "Cloud Shell – getting started"
excerpt: "Start Linux development in your browser without local installation."
slug: google-cloud-shell
original: google-cloud-shell
publishedAt: "2026-12-31"
status: published
author: Jeesitiimi
tags: [Cloud, GitHub]
---

## Start in your browser

Open [Cloud Shell](https://shell.cloud.google.com/), sign in and wait for the terminal. No paid cloud resource is needed for this exercise. Check your environment:

```bash
pwd
echo "$HOME"
df -h "$HOME"
git --version
python3 --version
node --version
command -v gh
```

Use official installation instructions if a tool is missing.

## First exercise

```bash
mkdir -p "$HOME/jeesitiimi-harjoitus"
cd "$HOME/jeesitiimi-harjoitus"
printf 'Hello Cloud Shell!\n' > hello.txt
cat hello.txt
```

Use Open Editor to edit and save the file. Do not use real customer data.

## GitHub

If gh is available, run `gh auth login --hostname github.com --web` and follow the device login instructions on GitHub itself. Check `gh auth status`; use `gh auth setup-git` for HTTPS Git authentication if needed. Clone only authorised repositories. See the [PAT guide](/en/articles/github-pat).

## Limits

Default quota: 50 hours per week; home storage: 5 GB; maximum session: 12 hours. Idle sessions can end after 40 minutes. Home files may be deleted after 120 days without access. Back up your work independently. Ephemeral mode does not retain files. Do not use Shell as an always-on server. If the editor fails, try its separate window rather than disabling browser protections globally.

See [official limits](https://docs.cloud.google.com/shell/docs/quotas-limits) and [cloud costs](/en/articles/google-cloud-costs).
