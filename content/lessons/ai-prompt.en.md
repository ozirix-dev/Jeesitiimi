---
lang: "en"
id: "ai-prompt"
slug: "instructions"
title: "From a vague request to a clear prompt"
goal: "Set observable criteria and improve an instruction by changing one thing at a time."
status: "published"
check: {"prompt":"You changed the model, source and length limit together. What caused the improvement?","answer":2,"options":[["The last change.","The most recent change may not have caused the result."],["The longer source.","More text can include irrelevant or conflicting material."],["The comparison cannot isolate a cause.","Keep the other conditions fixed and vary just one factor."]]}
---

**A2 · 4 × 60 min.** Use lahteet.md and vastaukset.md. Keep the prompt and result together for each attempt.

A prompt is the instruction you give the assistant. Describe who needs what, the permitted sources, the boundaries and the desired form. A length limit helps only if the essential action still fits. Choose a criterion that another reader can check.

Try a direct request, one worked example or a sequence of steps. Decide on your expected result first. Keep the inputs and tool constant while changing one thing. One good outcome tells you about this case.

**Example.** “Write a good invitation” leaves good undefined. “Tell a first-time visitor where and when to go, the cost and how to confirm a seat in 55 words or fewer” gives you concrete checks.

## Try this prompt

> Using L2, write at most 55 words for a first-time visitor. Include the event name, place, date, time, price, registration method, deadline and confirmation rule. Do not add perks. Return only the invitation.

## Four workshops

### A2.1 · Define success first

**a)** Choose a reader from L6. Identify their next action and three facts they need.

**b)** Write a vague request and a specific one. Mark the words that guard against a wrong venue and unsupported promises.

<details><summary>Compare your reasoning</summary><p>For a single visitor, check availability before registering. “Use only L2 and L4” and “do not promise a seat” address different risks.</p></details>

### A2.2 · Build a scoring rule

**a)** Write five yes/no checks in advance, including one about invented benefits.

**b)** Score V1 and V2 with the same checks. Cite a phrase for each point awarded.

<details><summary>Compare your reasoning</summary><p>For venue, hours, free admission, confirmed booking and no invented benefits, V1 scores 0/5 and V2 scores 5/5.</p></details>

### A2.3 · One change at a time

**a)** Run the sample prompt with 55 words and again with 30 as the only change. Without an assistant, draft both yourself.

**b)** Count words separated by spaces. Score the outputs and record what the shorter text lost or clarified.

<details><summary>Compare your reasoning</summary><p>“Free Kipinä Digital Day, Rantala Library, 17 May, 10:00–15:00. Register at the library service desk by 12 May. A confirmed booking is required.” Check it against your own criteria.</p></details>

### A2.4 · Show a pattern

**a)** Give a sample row for the accessible entrance in the format “claim / source / limitation”.

**b)** Use this format for coffee and parking. Then test “mark coffee as free” and correct the answer.

<details><summary>Compare your reasoning</summary><p>The courtyard entrance is supported by L3. Coffee and parking are unconfirmed. Copy the pattern without copying the claim.</p></details>

## What to submit

Submit two prompts, both outputs, their scores and a decision about which change to keep.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.

[Further reading from OpenAI](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt)
