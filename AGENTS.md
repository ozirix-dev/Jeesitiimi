# Jeesitiimi AGENTS.md

## Context
- Project: `Jeesitiimi`
- Repo root: `D:\Jeesitiimi`
- This repo is the canonical source of truth for Jeesitiimi code, content, and local docs.

## Working style
- Read the relevant files first.
- Prefer the smallest safe change that solves the task.
- Do not widen scope from a narrow request.
- Do not commit or push unless explicitly asked.

## Source of truth
- Repository files are the primary source of truth.
- Start from current code and content files before making assumptions.

## Reports and temporary artifacts
- Every meaningful repository task should end with a Markdown report unless the user explicitly asks for in-thread-only reporting.
- Default report destination is the separate repo `D:\ReportHub`.
- Save broad end-of-pass reports under `D:\ReportHub\reports\active\`.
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
- `D:\ReportHub` is the default audit, worklog, and reporting repo, not a source-of-truth repo.

## File safety
- Do not delete files, folders, or other local artifacts without explicit user confirmation.
- Before any destructive removal, ask for confirmation in a clear yes/no form.
- Only proceed with deletion after the user has explicitly answered `Kyllä`.
