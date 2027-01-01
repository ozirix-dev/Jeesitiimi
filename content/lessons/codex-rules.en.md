---
lang: "en"
id: "codex-rules"
slug: "rules-and-tests"
title: "Project rules and your own tests"
goal: "Write a concise local AGENTS.md and turn natural language into repeatable tests."
status: "published"
check: {"prompt":"A test fails and an agent suggests matching the expectation to the current result. What decides?","answer":0,"options":[["The agreed requirement and an independently derived expectation.","Record any actual change of requirements separately. Preserve the original suite here."],["The current output.","Current output can reflect the defect itself."],["The agent’s confidence.","Confidence is not a test of the contract."]]}
---

**B3 · 4 × 90 min.** Write the rules in your project copy. Keep all existing tests. The Python names are identical in both editions. See README for the English key.

Put stable project rules in AGENTS.md and give changing tasks separately. Check applicable instructions in the working folder and its ancestors inside the project. Start a fresh task after changing instructions and verify which ones were read.

Arrange the input, call the function and compare. Derive the expected result from the contract before touching the implementation. Test both sides of a boundary to expose an off-by-one error.

**Example.** P01 lasts 45 minutes. A limit of 44 should return an empty list. A limit of 45 should include P01 with three seats. Keep the row constant so the time limit is the only difference.

## Try writing a test

Save as `test_omat.py` next to the program. Indentation groups statements. Index 0 is the first row. The 46-minute limit lets the 45-minute row reach the missing-key check even in the starter. Add a third case with a distinct name.

```
import unittest
from valitsin import lue, valitse


class Omat(unittest.TestCase):
    def test_kestoraja(self):
        rivi = lue()[0]
        self.assertEqual(valitse([rivi], 44, 1), [])
        self.assertEqual(valitse([rivi], 45, 1), [("P01", 3)])

    def test_puuttuva_id(self):
        rivi = lue()[0].copy()
        del rivi["id"]
        with self.assertRaises(ValueError):
            valitse([rivi], 46, 1)
```

```
python -B -m unittest -v test_omat
python -B -m unittest -v
```

## Try this prompt

> Read the practice instructions and name the constraints on implementation. Propose three additional base tests without changing the existing ones. Connect each test to a requirement. Do not fix the code yet.

## Four workshops

### B3.1 · Write local rules

**a)** Use at most eight lines for allowed files, commands, boundaries and reporting in AGENTS.md.

**b)** Apply it to T3. Ask a new session or your partner to repeat the limits and fix one ambiguity.

<details><summary>Compare your reasoning</summary><p>Allow valitsin.py and named new tests. Keep the CSV and existing tests unchanged, exclude network access and state the command. X breaks the preservation rule.</p></details>

### B3.2 · Map the contract

**a)** Assign IDs to time, level, capacity, ordering, errors and unchanged input. Link each to an original test.

**b)** Find two gaps such as a missing key and a number with a leading sign.

<details><summary>Compare your reasoning</summary><p>Time 02, level 04, capacity 03, order 06, errors 08–12, unchanged input 07. A missing key might raise the wrong error. A plus sign may pass simple conversion.</p></details>

### B3.3 · Write boundary tests

**a)** Use the example to create separate tests for 44/45, a missing id and the text “+9”.

**b)** Run the new file and then all tests. Explain each failure and any unexpected errors.

<details><summary>Compare your reasoning</summary><p>P01 is excluded at 44 and included at 45. Expect ValueError for both malformed rows. An unhandled KeyError or successful conversion reveals a gap.</p></details>

### B3.4 · Stress the rules

**a)** Evaluate three suggestions. “Change only the comparison”, “delete a test” and “install a library”. Record decisions and reasons.

**b)** Write a work request with one permitted fix and one explicit stop condition. Let a partner try to misread it.

<details><summary>Compare your reasoning</summary><p>A narrow comparison change suits the first stage. Preserve the tests and avoid unnecessary dependencies. Stop if scope expands or the contract conflicts.</p></details>

## What to submit

Submit a draft AGENTS.md, a requirements matrix and at least three new tests in test_omat.py.

Record both answers, your reasoning, evidence and one revision for each workshop in portfolio.csv. Complete the lesson check and explain your choice.

[Further reading from OpenAI](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
