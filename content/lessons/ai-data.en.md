---
lang: "en"
id: "ai-data"
slug: "data"
title: "Spreadsheets, calculations and cost"
goal: "Check totals two ways and compare the cost of a run with the quality of its result."
status: "published"
check: {"prompt":"What does the sum of varattu measure?","answer":0,"options":[["Seat bookings across six workshops.","One person may book several workshops. Unique visitors cannot be counted from these rows."],["Distinct visitors.","One person may have booked more than one session."],["Cash payments.","A booking count is not a payment record."]]}
---

**A5 · 4 × 60 min.** Open pajat.csv as text or import it with comma separators. Read L2–L4 and L6 in lahteet.md and T5 in tyotilanne.md. A token is a unit of text processed by a model. A word count cannot give an exact token count.

A CSV file is text with one row per workshop in this exercise. Commas separate fields and the headings tell you what each number means. Check row counts, blanks, duplicate IDs and invalid ranges first.

Sum capacity and bookings separately. Divide total bookings by total capacity to measure overall occupancy. Averaging the percentages of differently sized workshops answers a different question. Round at the end.

**Example.** If one of three seats is taken in one room and all seven in another, occupancy is 8/10 or 80%. The unweighted average is about 66.7%. Label the measure.

## Try this prompt

> Calculate capacity, bookings and available seats by row and in total. Show formulas and units. Can you infer the number of unique visitors? Stop and identify any invalid row before reporting totals.

## Four workshops

### A5.1 · Read a record

**a)** Make a table of ID, capacity, bookings and remaining seats. Check all six IDs and the capacity limits.

**b)** Calculate remaining seats. Try nine bookings for P05 on a separate piece of paper. Keep the source unchanged.

<details><summary>Compare your reasoning</summary><p>The six counts are 3, 0, 4, 1, 4 and 3. Nine exceeds P05 capacity, so request a correction.</p></details>

### A5.2 · Two routes to a total

**a)** Add the remaining seats, then subtract total bookings from total capacity. Compare.

**b)** Report overall occupancy to one decimal place. Give and correct one misleading interpretation.

<details><summary>Compare your reasoning</summary><p>54 seats minus 39 bookings leaves 15. The row sum agrees. 39/54 is 72.2%. The number of distinct visitors is unknown.</p></details>

### A5.3 · Find a workshop

**a)** Answer both L6 questions from L2–L4 and the original pajat.csv. Apply level, time and availability independently.

**b)** Compare available seats in text or a chart. Give the snapshot time and explain a rejection.

<details><summary>Compare your reasoning</summary><p>You may attend without your own device (L2). Loan devices are unconfirmed (L3). P01 and P06 each have three seats and suit one beginner with 45 minutes. P03 has four and also suits three with an hour. P02 is full. P04 needs prior skills. Snapshot at noon on 10 April.</p></details>

### A5.4 · Price a run

**a)** Use T5 to compute the cost of P and Q, the time difference and the relative cost change from P.

**b)** Pick a method if 6/6 is required. What data would you need before recommending it generally?

<details><summary>Compare your reasoning</summary><p>P costs 4 + 3.2 = 7.2 points and Q costs 1.6 + 2.4 = 4. Q takes 20% less time and 44.4% fewer points. Only Q meets 6/6. Repeat on other examples.</p></details>

## What to submit

Submit calculations on paper or in a spreadsheet, two independent checks and a decision of at most 80 words.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.

[Further reading from OpenAI](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt)
