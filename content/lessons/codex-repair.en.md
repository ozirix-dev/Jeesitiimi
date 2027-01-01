---
lang: "en"
id: "codex-repair"
slug: "repair"
title: "A small fix and its full impact"
goal: "Repair the program in stages and show the effect of each change using both existing and new tests."
status: "published"
check: {"prompt":"A workshop is too long and its booking count is invalid. What happens?","answer":1,"options":[["Silently discard it.","A filter cannot make malformed input valid."],["Stop the search with the specified error.","The contract requires validation of all rows so malformed input cannot disappear behind a filter."],["Correct the number automatically.","Altering the booking count changes the source without authorisation."]]}
---

**B4 · 4 × 90 min.** Read T3 and your test results. Authorise work only in the practice copy. Preserve the baseline before each change.

Make one understandable change at a time. Review the diff, run a targeted test and then run the suite. Partial improvement narrows the next investigation. Record regressions as well as improvements.

Separate validation from selection. Check the shape, ranges and ID of every row. Then select from validated records. Sort first by duration and then by ID, even though the returned pair omits duration.

**Example.** P05 is too long for a 45-minute search. Nine reservations for its eight seats would still be invalid. Skipping the row before validation could hide the problem.

Run a targeted test like this and repeat the full suite. Check what changed.

```
python -B -m unittest -v test_valitsin.Perus.test_02_tasan_rajalla
python -B -m unittest -v
```

## Try this prompt

> Edit only valitsin.py. For this step, implement the inclusive time boundary and the free-seat condition. Preserve inputs, CSV and tests. Run targeted checks and the suite. Report the change and remaining failures. Do not publish.

## Four workshops

### B4.1 · Repair selection

**a)** Implement or commission the one-file fix. Read the diff and run tests 02, 03 and 05.

**b)** Run the suite. Compare with B2 and list the remaining causes. Keep the work open until verified.

<details><summary>Compare your reasoning</summary><p>The exact time limit qualifies and at least one place must be free. Tests 02, 03 and 05 should now pass. Ordering and validation still need attention.</p></details>

### B4.2 · Reject invalid data

**a)** Check argument types and ranges. Validate identifiers and numeric strings. Allow leading zeroes but reject signs and whitespace.

**b)** Try a duplicate ID and an invalid row outside the search. Check that the entire row is absent from the error message.

<details><summary>Compare your reasoning</summary><p>Enforce type, range and format. Keep a set of seen IDs. Check every row before selection and raise a general ValueError.</p></details>

### B4.3 · Order the output

**a)** Calculate the expected 120-minute level 2 result by hand. Reverse the input order and compare.

**b)** Implement sorting and pair creation. Keep a deep copy to prove the input remains unchanged.

<details><summary>Compare your reasoning</summary><p>Expect P01, P04, P06, P03, P05 with counts 3, 1, 3, 4, 4. Sort a separate list to avoid mutating the input.</p></details>

### B4.4 · Check the suggestion

**a)** Compare your implementation to T3. Justify one rejection and one accepted part.

**b)** Run the original and new tests. Compare the CSV and original tests against the baseline. Record the version and result.

<details><summary>Compare your reasoning</summary><p>Accept Y’s sequence and reject X’s weaker checks. Demonstrate at least 12 original and three additional tests with an actual run.</p></details>

## What to submit

Submit three explained changes, test results for your own version, a baseline comparison and one justified rejection.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.
