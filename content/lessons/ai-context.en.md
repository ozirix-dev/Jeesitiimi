---
lang: "en"
id: "ai-context"
slug: "context"
title: "Resume a conversation after a break"
goal: "Adapt information to two audiences and leave enough context for someone else to continue."
status: "published"
check: {"prompt":"A new conversation receives only “carry on”. What should you provide first?","answer":0,"options":[["The active source, goal, scope and next action.","A short handoff states what is current, what is missing and which actions are allowed."],["Every old message with identifiers.","An entire history can expose data and superseded details."],["Only the name of the previous model.","A model name says nothing about the task."]]}
---

**A3 · 4 × 60 min.** Use L1–L3 and V4. To test a handoff, start a new conversation with only your brief and its permitted source extracts.

Context is the information available for the current task. A long conversation can contain rejected and approved drafts together. History and memory can vary between sessions. Explicitly identify the current source, date and version.

Change the format while preserving meaning. Check numbers, dates and small words such as “only”, “may” and “by”. Ask someone to explain the instruction back to you after a translation.

**Example.** “You may come without your own device” became “You will get one at the venue.” Compare what each version promises. Correct the meaning before shortening the copy again.

## Try this prompt

> Continue from the handoff below. Treat L2 and L3 as current. List two open questions and draft a 40-word sign for a beginner. Do not send or publish it.

## Four workshops

### A3.1 · Remove stale information

**a)** Read L1 and L2. Log three changes from proposed to confirmed details.

**b)** Summarise L2 and L3 in six bullets with source codes. Leave L1 as background.

<details><summary>Compare your reasoning</summary><p>Venue, hours and cost changed. Also preserve registration, confirmation and access directions.</p></details>

### A3.2 · Two channels

**a)** Write a 35–55 word notice and a reminder of at most 160 characters including spaces for readers who already have the invitation.

**b)** Mark one condition both must preserve. Explain what reminder readers need to know already.

<details><summary>Compare your reasoning</summary><p>“Kipinä Digital Day, 17 May. Register at Rantala Library service desk by 12 May. A confirmed booking is required.” The reader needs to know the hours.</p></details>

### A3.3 · Preserve meaning

**a)** Translate the registration rule into Finnish or rewrite it in two plain English sentences.

**b)** Hide the original and restate it. Check the deadline, place and word “confirmed”.

<details><summary>Compare your reasoning</summary><p>“Register at the library service desk by 12 May. You need a confirmed booking to attend.” Visiting the desk alone does not guarantee a place.</p></details>

### A3.4 · Continue tomorrow

**a)** Use V4 to write a handoff of up to 100 words. Include sources, version, completed work, gaps, permission and next action.

**b)** Give a partner only your handoff or read it after a break. Record one unanswered question and fix the handoff.

<details><summary>Compare your reasoning</summary><p>The calculation and delivery lack evidence. Verify against L2 and allow drafting only. Include a short extract if the next reader lacks the source.</p></details>

## What to submit

Submit both versions, a comparison of their meanings and a handoff of at most 100 words that someone else can use.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.

[Further reading from OpenAI](https://help.openai.com/en/articles/8590148-memory-in-chatgpt)
