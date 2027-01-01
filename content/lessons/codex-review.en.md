---
lang: "en"
id: "codex-review"
slug: "review"
title: "Review the change independently"
goal: "Find a flaw before reading a proposed solution. Choose the appropriate check and tie the result to the tested version."
status: "published"
check: {"prompt":"v7 passed, then v8 changed the ordering. How do you report status?","answer":2,"options":[["Pass v8 too.","The change to ordering has not yet been checked."],["Delete the unknown file and approve.","An unknown file might belong to someone else. Identify it before taking action."],["Mark v8 unverified and investigate the file.","The earlier result does not cover the later change. Preserve the unknown file without running it."]]}
---

**B5 · 4 × 90 min.** Use a separate fault copy and T4. Do not try desktop control on a real user account.

Start with the contract and implementation. Write your own observation before reading the author’s summary. A useful finding describes the input, expected and actual outcomes, consequence and reproduction steps.

Continuous integration, or CI, covers the tested version and the checks that ran. A subsequent change needs fresh evidence. A passing result says little about any important case the tests omit.

**Example.** In T4 the comment applies to v7, but v8 changes ordering. Establish where the unknown file came from. Do not run it or include it in the delivery while its purpose is uncertain.

**Compare safely.** Use your editor’s file comparison. If you are on a local Git practice branch, use the commands below to see status, differences and the recorded revision. Review new files separately.

```
git status --short
git diff -- valitsin.py
git diff --cached
git rev-parse --short HEAD
```

## Try this prompt

> Review this practice copy in read-only mode. Compare the change with the contract before reading the author's summary. Find a minimal counterexample. Separate observations, assumptions and checks not run. Do not fix files or publish anything.

## Four workshops

### B5.1 · Break one assumption

**a)** Make a separate fault copy of your working version. Change only the time comparison to strict. Predict the effect.

**b)** Run the focused check in the fault copy. Return to the intact version and repeat.

<details><summary>Compare your reasoning</summary><p>Test 02 should expose the 45-minute defect. If it passes, verify the directory and comparison. Leave the fault copy out of delivery.</p></details>

### B5.2 · Start a fresh review

**a)** Swap work with a partner or perform a fresh self-review after a break without reading the old report. Check modified and new files.

**b)** Record a finding or state coverage limits using two tests. Distinguish independent review from self-review.

<details><summary>Compare your reasoning</summary><p>Give the smallest input, behaviour, impact and requirement. Another look by the same author is self-review. If you found no defect, say what you checked.</p></details>

### B5.3 · Choose a tool

**a)** Choose a check for a Python function, keyboard access to a fictional web form and a setting available only on a desktop.

**b)** Explain how to avoid interrupting someone using the computer. State when to wait.

<details><summary>Compare your reasoning</summary><p>Test the function locally. Prefer Playwright in an isolated browser. Reserve Computer Use for a necessary and permitted desktop action. Schedule it separately if the desktop is busy. This is a paper decision.</p></details>

### B5.4 · Decide on the right version

**a)** For T4, tabulate tested version, current version, evidence gaps and risk.

**b)** Write a HOLD note in 65 words or fewer with clear conditions for reassessment.

<details><summary>Compare your reasoning</summary><p>v7 checked, v8 pending. Identify the file, review the diff, rerun on v8 and recheck order. A positive review still does not authorise publishing.</p></details>

## What to submit

Submit a review, a counterexample, a choice of tool and a reasoned decision to continue or pause. Identify reviewer and version.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.
