---
lang: "en"
id: "codex-project"
slug: "handoff"
title: "Autonomy and handoff"
goal: "Prepare a reproducible local delivery, define a bounded follow-up and plan for recovery."
status: "published"
check: {"prompt":"The target state is already verified. What should you do?","answer":0,"options":[["Record the evidence and zero changes.","An extra write can create risk when the goal already holds. Publication needs a separate decision."],["Create an empty change as proof.","A no-change result can be documented without an extra edit."],["Merge into the main branch.","Meeting the goal does not grant permission to merge."]]}
---

**B6 · 4 × 90 min.** Prepare a working baseline first. Then complete the separate final project. You need no remote repository, production credentials or live service.

Let the agent choose implementation details within a goal, file scope and budget. Define completion and stop conditions before it starts. A second run after a successful repair should avoid unnecessary edits.

A useful handoff says what changed, in which version, how it was tested and with what result. State checks not run and who owns the next decision. Write a local draft for review.

**Example.** If the second run finds the time boundary already fixed, leave the file alone. Record the initial state, repeated test and zero changes. This is an example of an idempotent operation.

## Try this prompt

> Check the agreed copy first. If the base requirements already hold, leave the implementation alone. Otherwise limit changes to valitsin.py and at most two attempts. Stop on ambiguous requirements. Return local evidence without publishing.

## Four workshops

### B6.1 · Set autonomous limits

**a)** Turn “go all out and keep going independently” into a goal, scope, evidence requirement, time budget and stop condition.

**b)** Apply it to an already working copy, an ambiguous requirement and a request for more permissions. Record decisions.

<details><summary>Compare your reasoning</summary><p>For example, allow 20 minutes and two attempts. Verify and stop if complete. Isolate a gap or permission issue and continue only independent checks.</p></details>

### B6.2 · Repeat from a clean copy

**a)** Copy only reviewed code, data, instructions and tests to an empty folder. Check the inventory and run the suite.

**b)** Compare with the working copy. Investigate missing files or a wrong directory before changing the program.

<details><summary>Compare your reasoning</summary><p>Include valitsin.py, pajat.csv, test_valitsin.py, test_omat.py, README and work rules. Verify count and exit code. OK with zero tests is insufficient.</p></details>

### B6.3 · Prepare a review draft

**a)** Write ARVIO.md with the goal, version, boundaries, changes, tests, residual risk and recovery method.

**b)** Add two precise questions for a reviewer. Mark it as a draft. Do not create a real pull request.

<details><summary>Compare your reasoning</summary><p>Ask about overbooked rows beyond the time limit and whether sorting preserves input. Recover into a fresh folder from a preserved copy.</p></details>

### B6.4 · Hand over and continue

**a)** Give a reader only the clean copy and ARVIO.md or repeat independently after a break as a self-check. Time the run.

**b)** Prepare a receipt and correct one ambiguity in the instructions. Identify any recheck needed and preserve the starting version for the project.

<details><summary>Compare your reasoning</summary><p>Record the operator, version, command, test count, result, limits and decision. Do not claim hosted checks. Include documentation changes in the inventory.</p></details>

## What to submit

Submit a clean baseline, a local review draft, recovery instructions and a verifiable handoff. This version starts the final project.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.

[Further reading from OpenAI](https://learn.chatgpt.com/docs/agent-approvals-security)

## Independent assessment · Group workshop selector · 24 h

Build a local tool for the library adviser. It recommends single workshops. Do not book seats or publish the program.

### Week 13 · Design and tests · 6 h

Use your B6 baseline and the original CSV. If you need the separate reference baseline, disclose that help. Verify the twelve original tests first.

Add a fourth parameter to give **valitse(rivit, minuutit, taso, ryhma=1)**. Accept only a positive integer group size. Reject booleans and invalid sizes with ValueError even for an empty list. Include workshops only if the entire group fits. Report available places before any hypothetical booking. Keep old calls working.

Write at least six new test methods in test_ryhma.py covering the default, exact capacity, one seat short, invalid values and types, order and unchanged inputs. Capture a failing new test before implementation.

### Week 14 · Working first version · 6 h

Give Codex one bounded task or implement it yourself. Review the diff, compute two results by hand, run the focused tests and the whole suite and keep B-v1. Only when the group feature works, open **muutos-B.md**. Preserve your original data.

### Week 15 · Change the contract · 6 h

Document what could break. Add at least four methods in test_suljetut.py covering the default, closing a workshop with a group, invalid closures and invalid data in a closed workshop. Capture a failure before implementing the change. Check prior calls and input preservation. Explain one rejected design.

### Week 16 · Review and handoff · 6 h

Deliver the program, original CSV and tests, all additional tests, working rules, a user guide in KAYTTO.md and a local ARVIO.md. Identify the version, changes, requirement-to-test mapping, results, limitations and recovery procedure. Check newly added files too. Ask for an independent review or label a later self-review honestly. Address findings, then rerun the final files from a clean copy. Report the results separately for the 12 original tests, your three B3 tests, at least six group-size tests and at least four tests for closed workshops.

In five minutes, predict and run a new input, explain a rejection, show a regression test and explain how to recover B-v1. Consider the impact of one new condition without editing code.

### How to pass

Use **Pisteytys-B.csv**, five points per demonstrated item. Functionality 25, tests 25, reliability 15, scope and review 15, handoff and demonstration 20. Require at least 70/100 and corrected lesson portfolios. All agreed tests must pass on the same delivery copy. Preserve the CSV and original tests. Require at least six plus four new extension tests, genuine run evidence and adherence to scope. Submit missing evidence again. For a separate ChatGPT and Codex skills demonstration include a redacted real planning exchange and an actual supervised Codex step.

<details><summary>Check after implementing both extensions</summary><p>At 60 minutes, level 1, group size 3 and P06 closed, expect P01 with 3 places followed by P03 with 4. An unknown ID must raise ValueError. An overbooking in a closed row must still be detected. Count at least 25 tests when including your three B3 cases.</p></details>

## Three optional challenges

Allow another two to four hours per challenge beyond the core course.

1. Try group sizes 1–12 at both skill levels and four time limits. Increasing group size must never add an eligible workshop. Name a defect this property would miss.
2. Simulate CI locally. Run the same suite on two identifiable copies. Show how a broken comparison would block delivery. Do not schedule a task or start an online service.
3. Split planning, implementation and review into three roles. Limit each role to the data it needs. Compare time, defects and missing evidence with a solo attempt. Label simulated roles.
