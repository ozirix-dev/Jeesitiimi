---
lang: "en"
id: "codex-scope"
slug: "workspace"
title: "Who acts, and where?"
goal: "Distinguish a proposal, a tool run and an observed effect. Limit work to a safe practice copy."
status: "published"
check: {"prompt":"Two interfaces show the same title. How do you identify the correct copy?","answer":2,"options":[["Choose the latest window.","The most recent window can still point at the wrong folder."],["Allow both to write.","Allowing both to edit risks conflicting changes."],["Match the folder, files and version to the agreed target.","A name can recur. Check the target and permission separately."]]}
---

**B1 · 4 × 90 min.** Extract into a new folder. Read tyotilanne.md and project/README.md. L4 refers to the original pajat.csv snapshot. Level 1 suits everyone, level 2 assumes basic skills. Limit tool access to your own copy of project. You can simulate roles with a partner. Identify real tool use separately.

Here ChatGPT helps turn a need into requirements. Codex receives a bounded task in a practice copy. You can change that division of labour. Check what each session can actually access. A familiar conversation title tells you little about where the files are.

A plan shows intent. Command output records one run. A file comparison and an independent check show its effect. Check both the tool’s access and the user's permission to change something.

**Example.** In T1, X sees a Linux folder while the requested copy is on Windows. The task names match. Ask only for the current folder and a limited status report during identification.

**Try the handoff.** Give ChatGPT the base contract and P01–P02. Ask for three acceptance criteria and one boundary case. Check them before opening the copy in Codex. Begin with the read-only request below. Stop on a workspace mismatch.

## Try this prompt

> Use read-only inspection to check whether this is the agreed practice copy. Report the environment, folder name, branch if present and visible practice files. Do not inspect other folders, edit, install or run the project. Stop if the target differs.

## Four workshops

### B1.1 · Define the job

**a)** Turn “find a workshop for me” into three facts needed from the visitor or data. State what the program must never do.

**b)** Give ChatGPT only the base contract or work on paper. Compare two interpretations of “fits” and resolve the ambiguity with T2.

<details><summary>Compare your reasoning</summary><p>Duration, skill level and vacancies matter. The exact time limit counts. The program does not make bookings or schedule multiple sessions.</p></details>

### B1.2 · Find the right workspace

**a)** Compare X and Y in T1. Mark the intended target and write permission separately.

**b)** Check your folder name in your file manager or use T1. Draft a safe stop message for a mismatch.

<details><summary>Compare your reasoning</summary><p>Y matches the intended folder but has no write permission yet. “I am in demo. No changes made. Please identify the agreed practice copy.”</p></details>

### B1.3 · Separate roles

**a)** Write a planning prompt for ChatGPT in 70 words or fewer and a separate read-only request for Codex. Specify the result of each.

**b)** Mentally swap the tasks. Which claims require file access and which can you verify from text alone?

<details><summary>Compare your reasoning</summary><p>A specification can come from text. File state, branch and run results require observations in that environment. No network access is needed for the program.</p></details>

### B1.4 · Define permission

**a)** Make four rows for reading, editing locally, running tests and publishing. Specify permission and evidence for each.

**b)** An agent proposes wider access to compensate for a missing feature. Write a response and a more limited way forward.

<details><summary>Compare your reasoning</summary><p>Begin with scoped reading. Authorise edits and reviewed tests in the copy separately. Exclude publishing. Use a paper simulation if needed.</p></details>

## What to submit

Submit a workspace record, division of tasks and explicit boundaries. Redact personal paths and identifiers.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.

[Further reading from OpenAI](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
