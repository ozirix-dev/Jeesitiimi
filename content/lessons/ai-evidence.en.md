---
lang: "en"
id: "ai-evidence"
slug: "evidence"
title: "What can an AI assistant actually do?"
goal: "Distinguish a fact supported by a source from an inference or an invented detail."
status: "published"
check: {"prompt":"The assistant says “Registration complete.” What do you know for certain?","answer":1,"options":[["The booking is valid.","A booking needs a record beyond a message."],["The assistant produced a sentence. A booking needs separate evidence.","Only a confirmation from the booking system could establish that the booking went through."],["The booking was rejected.","No proof of success does not imply rejection."]]}
---

**A1 · 4 × 60 min.** Open lahteet.md (L1–L7) and vastaukset.md (V1–V4) from the ZIP. Optionally start a fresh chat. Append only the allowed extracts to your prompt. Save the first response before editing. The simulated replies also work on paper.

Imagine completing the sentence “At a library event you can usually get…”. You might say coffee without knowing whether anyone ordered it. A language model produces text using patterns it has learned and the context you supply. A fluent completion can be wrong.

An assistant might suggest a title, process a table you give it or use a tool in its environment. Keep three questions separate. What did you request? What did it say? What effect can you observe independently?

**Example.** L3 leaves loan devices unconfirmed. Both “you will get a device” and “there are none” go beyond that evidence. L2 separately confirms that bringing your own device is optional.

**First attempt.** Write your suggestion before asking an assistant. Compare a sentence with the source. Ask for a revision of just that sentence. Keep the full file out of the conversation.

## Try this prompt

> Use only the L2 and L3 notes below. In two sentences, tell a first-time visitor whether they must bring a device and whether they can borrow one. Cite the source codes and mark any unknown. Do not book anything.

## Four workshops

### A1.1 · Your first answer

**a)** Write a two-sentence invitation to a friend using L2. Underline the date and the next step.

**b)** Compare it with V2. Identify one shared fact, one difference in emphasis and one point to verify against L2.

<details><summary>Compare your reasoning</summary><p>Check 17 May, registration at the service desk by 12 May and the confirmed booking rule. V2 also mentions devices.</p></details>

### A1.2 · One claim per row

**a)** Break V1 into at least eight separate claims. Price and venue are different claims.

**b)** Classify each as supported, contradicted or unknown. Cite L1–L5.

<details><summary>Compare your reasoning</summary><p>The event date is correct. L2 contradicts the place, time, fee and laptop requirement. Lunch, tablets and the unique visitor count lack evidence.</p></details>

### A1.3 · Where tools matter

**a)** Compare suggesting a title, counting available seats and confirming a booking. What data or permission does each require?

**b)** Describe acceptable evidence of completion for each. Keep this exercise on paper.

<details><summary>Compare your reasoning</summary><p>A title is visible. A calculation can be reproduced. A booking requires permission and a receipt. Do not make a real booking.</p></details>

### A1.4 · Help without overpromising

**a)** Answer “Do I need a device?” in two ways. Write one for someone unfamiliar with computers.

**b)** Ask a reader what they would bring. Working alone, list two possible misunderstandings and revise.

<details><summary>Compare your reasoning</summary><p>“You can come without a device. Ask the service desk first if you need to borrow one.” Borrowing remains unconfirmed.</p></details>

## What to submit

Submit a claim log and a corrected invitation. Label each checked statement with a source or mark it unresolved.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.

[Further reading from OpenAI](https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth)
