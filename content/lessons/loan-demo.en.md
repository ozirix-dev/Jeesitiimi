---
lang: en
id: loan-demo
slug: stock-change
title: "Test a new delivery of lamps"
goal: "Demonstrate that a rejected request preserves an earlier successful loan."
status: published
check:
  prompt: "Which observation demonstrates the correct rollback boundary?"
  answer: 0
  options:
    - ["The first loan survives while the latest deductions are reversed.","The earlier committed operation remains intact."]
    - ["All counts return to initial values.","That would erase the earlier success too."]
    - ["A second loan with zero amounts is inserted.","A rejected request should create no loan."]
---

## Independent assessment

Start from a new working copy. Set initial stock to two lamps and three tents. First change the expected initial state and assertions in verify. A two-lamp request can now succeed. Replace the first rejection case with two tents and three lamps.

Then borrow one of each. Next request two tents and two lamps. Check with an independent read that the second attempt left the first loan intact. Use the final lamp in a successful loan with two tents.

Deliver the change, tested Git archive and observations in both interface languages. The reference solution retains the original one-lamp stock.

## Check your work

Record both balances and the loan count at each step. Show that four is still rejected. Explain how in-memory storage and the lack of user accounts limit this to practice.

<details><summary>Compare with a model answer</summary><p>Expect (3, 2, 0), (2, 1, 1), (2, 1, 1) and (0, 0, 2). The middle rejection must preserve the first loan. Keep the original checks in their own Git revision.</p></details>
