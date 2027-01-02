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

If gh is available, run `gh auth login --hostname github.com --web` and follow the device login instructions on GitHub itself. Check `gh auth status`; use `gh auth setup-git` for HTTPS Git authentication if needed. Clone only authorised repositories. See the [PAT guide](/en/guides/github-pat).

## Limits

Default quota: 50 hours per week; home storage: 5 GB; maximum session: 12 hours. Idle sessions can end after 40 minutes. Cloud Shell automatically deletes your home directory after 120 days of inactivity. Back up your work independently. Ephemeral mode does not retain files. Do not use Shell as an always-on server. If the editor fails, try its separate window rather than disabling browser protections globally.

See [official limits](https://docs.cloud.google.com/shell/docs/quotas-limits) and [cloud costs](/en/guides/google-cloud-costs).

## Why work in the cloud?

Cloud Shell is a Linux terminal in your browser. Think of it as a borrowed workstation: commands run in Google's environment rather than on your Windows computer. You can practise Git, Python and command-line tools without installing them locally.

## A small, safe inspection exercise

Inspect a file in a new practice directory. These commands require no GitHub credentials or paid cloud resources.

```bash
(
  set -e
  mkdir -p "$HOME/jeesitiimi-harjoitukset"
  cd "$HOME/jeesitiimi-harjoitukset"
  work=$(mktemp -d tarkastus-XXXXXXXX)
  cd "$work"
  printf 'First line\nSecond line\n' > example.txt
  wc -l example.txt
  sha256sum example.txt > SHA256SUMS
  sha256sum -c SHA256SUMS
)
```

The line count should be two. SHA-256 is a digital fingerprint of a file. The check reports OK when the file matches the recorded digest. A digest alone does not establish trust or origin.

## Real-world trial: Kenkuru Cloud Lab

In a trial behind Jeesitiimi, we built a cloud-based software inspection tool. It retrieves a project with read-only access, scans text, checks PowerShell syntax without executing the inspected scripts and saves a report. Previous reports help identify changed files.

| Metric | Result on 31 December 2026 |
| --- | ---: |
| Inventoried files | 2,803 |
| Scanned text files | 2,789 |
| Text lines | 360,174 |
| PowerShell files | 74 |
| Detected PowerShell syntax errors | 0 |
| Total elapsed time | 18.69 s |
| Persistent lab storage | about 17 MiB |

The trial succeeded, but the report status was REVIEW: automated signals require human assessment. These results describe one project and one run, not all projects. The storage figure excludes the cloud system and Docker images.

The benefit is a division of labour: software performs repetitive mechanical checks, while people or AI assess the findings. Your computer remains available for other work. Potential AI usage savings have not yet been measured.

## Safety lessons

- Grant inspection tools only the read permissions they need. Keep credentials out of command history.
- Do not execute unknown project scripts merely to inspect them.
- Set time and resource limits for long runs. Docker can help isolate workloads but does not guarantee complete security.
- Keep reports and independent backups. Cloud Shell is neither an always-on server nor a backup by itself.
- Check cloud pricing before creating resources. The basic Shell exercise needs none.

Source: Kenkuru Cloud Lab local acceptance trial, 31 December 2026, anonymised measurement summary. This guide does not install Kenkuru's internal inspection tool.
