# Jeesitiimi AGENTS.md

## Context
- Project: `Jeesitiimi`
- Repo root: `D:\Projects\Products\Jeesitiimi`
- This repo is the canonical source of truth for Jeesitiimi code, content, and local docs.
- Current umbrella placement is `Products`; the earlier `Staging` location is retired.

## Master policy

- Follow `D:\Projects\_Hub\Master\AGENTS.md` for workstation-level defaults.
- This file contains only repo-specific additions, stricter overrides, and local
  read/verify rules.

## Working style
- Read the relevant files first.
- Prefer the smallest safe change that solves the task.
- Do not widen scope from a narrow request.
## Source of truth
- Repository files are the primary source of truth.
- Start from current code and content files before making assumptions.

## Linear
- Follow the umbrella Linear policy in `D:\Projects\_Hub\Master\AGENTS.md`.
- Jeesitiimi-specific Linear workflow details belong in `docs/linear-workflow.md`.
- Linear is the planning, prioritization, roadmap, and Codex work-queue layer.
- GitHub remains the source for code, commits, PRs, CI, and durable technical docs.
- Repo `docs/` remains the source for Jeesitiimi-specific operating decisions.
- ReportHub remains the audit/report surface.
- Do not put customer data, private screenshots, device serials, passwords, recovery keys, invoice contents, mailbox contents, or raw support evidence in Linear.
- Prefer `JEE-<number>` issue keys in branches, commits, PRs, and reports when Jeesitiimi Linear issues exist.
- Direct-main `cpr` is allowed when the user explicitly requests a fast cpr pass and strong PR-based Linear/GitHub linking is not required.

## Reports and temporary artifacts
- Every meaningful repository task should end with a Markdown report unless the user explicitly asks for in-thread-only reporting.
- Default report destination is the separate repo `D:\Projects\_Hub\ReportHub`.
- Save broad end-of-pass reports under `D:\Projects\_Hub\ReportHub\reports\active\`.
- Use the filename pattern `YYYY-MM-DD-<short-topic>.md`.
- Each report should usually include:
  - primary source repo
  - local path
  - GitHub URL
  - branch
  - commit if known
  - objective
  - what changed
  - validation performed
  - current status
  - git status
- `D:\Projects\_Hub\ReportHub` is the default audit, worklog, and reporting repo, not a source-of-truth repo.

## File safety
- Do not delete files, folders, or other local artifacts without explicit user confirmation.
- Before any destructive removal, ask for confirmation in a clear yes/no form.
- Only proceed with deletion after the user has explicitly answered `Kyllä`.

## Data PR

- Data PR -tallennus noudattaa Masterin standardia: https://github.com/ozirix-dev/Master/blob/main/handbook/data-pr.md
