---
lang: "en"
id: "codex-trace"
slug: "first-test"
title: "Your first program and a failing test"
goal: "Follow a record through the code, reproduce a failure and keep a baseline for comparison."
status: "published"
check: {"prompt":"The program prints a list. What does that prove?","answer":1,"options":[["The tests passed.","The example program and the tests are separate commands."],["This call returned a list. Its contents still need checking.","Successful execution and a correct result are separate observations."],["All inputs work.","One input tells you nothing about untested boundaries."]]}
---

**B2 · 4 × 90 min.** Copy only the contents of project into a fresh empty folder. Use Python 3.11 or later. Open your terminal there. Replace python with python3 or py -3 if needed. Read the files first.

A function receives input and returns a value. Here the input includes a list of rows. A dictionary lets you look up a field by name. CSV “45” is text. int converts it to a number but does not enforce the exact written form.

A test calls a function with known values and compares the result to an expectation. A failure might come from the code, the test or the environment. Read the final error, the test and the README before changing anything.

**Example.** In the starter, 45 < 45 is false, so P01 is excluded. P02 takes 30 minutes. Does the condition require a free seat? Predict the result before running the program.

## Run the starter

Check your path and four files. Use the first two commands in PowerShell or the last two in a macOS or Linux terminal.

```
Get-Location
Get-ChildItem -Name

pwd
ls -1
```

Run these separately. Immediately after each, read the exit code with `$LASTEXITCODE` in PowerShell or `echo $?` in Bash. Expect failures at first. If zero tests run, check the folder.

```
python --version
python -B -m unittest -v
python -B valitsin.py
```

## Try this prompt

> Explain valitsin.py for a beginner using P01 and P02. Compare each step with the contract. Separate predictions from observed results. Do not edit or run the program yet.

## Four workshops

### B2.1 · Prepare a copy

**a)** Make a separate copy as described in README. Read the four files, check their names and decide when to stop.

**b)** Keep the baseline in a separate folder or a local Git commit. Label it and explain how to recover it.

<details><summary>Compare your reasoning</summary><p>Keep README.md, pajat.csv, valitsin.py and test_valitsin.py together. Stop if you are in another project or have mixed in the baseline solution.</p></details>

### B2.2 · Trace a loop

**a)** For P01, P02 and P04, note duration, level, seats left and both comparison results for 45, 1.

**b)** Write the correct result for those three rows beside your trace. Name two incorrect or missing conditions.

<details><summary>Compare your reasoning</summary><p>P01 meets the level but fails the strict time test. P02 passes both despite being full. P04 needs more skill. Only P01 should be selected from these three.</p></details>

### B2.3 · Make the first run

**a)** Predict the result for all six rows. Run both commands separately and record each exit code immediately.

**b)** Capture a test name, expected value, actual value and relevant line. Without Python, use the simulated result under this workshop.

<details><summary>Compare your reasoning</summary><p>Three of twelve pass and nine fail. The script prints [(&#x27;P02&#x27;, 0)] instead of P01 and P06. The test command returns 1 while the script returns 0.</p></details>

### B2.4 · Classify the failures

**a)** Separate selection, ordering and validation issues. Can one test cover several categories?

**b)** State a first hypothesis and an observation that could refute it. Keep the original tests intact.

<details><summary>Compare your reasoning</summary><p>02, 03 and 05 concern selection, 06 also checks order and 08–12 check validation. A missing P01 at 46 minutes would need another explanation.</p></details>

## What to submit

Submit a baseline inventory, hand traces of two rows and an explanation of a failed assertion. Distinguish real and simulated runs.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.
