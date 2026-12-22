---
lang: en
id: ledger-retry
slug: retries
title: "Distinguish a retry from an identifier conflict"
goal: "Apply each valid event at most once per replay."
status: published
check:
  prompt: "Why keep seen separate from active?"
  answer: 1
  options:
    - ["A dictionary can hold only one value.","Many keys can coexist in one dictionary."]
    - ["Some processed requests have no active booking.","A full decision retains an identifier without reserving seats."]
    - ["Cancellation erases all history.","Only the active booking is removed."]
---

## Exercise

Complete TODO 2. Store the first structurally valid event for each identifier in seen. When a key is familiar, compare parsed dictionaries. Equal content gives retry and changed content gives conflict. In either case advance to the next record without changing the state.

Record new identifiers before checking capacity. Try a with reordered fields and then with a different seat count.

## Check your work

Check the second b too. It must not benefit from newly available seats. Explain why the next process remembers nothing.

<details><summary>Compare with a model answer</summary><p>Dictionary equality ignores key order. The first valid attempt remains in seen even after a full decision. State is local to one invocation.</p></details>
