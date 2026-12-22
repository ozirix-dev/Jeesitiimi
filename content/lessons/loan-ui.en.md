---
lang: en
id: loan-ui
slug: form
title: "Connect the form to authoritative stock counts"
goal: "Show correct balances after a successful loan and after rejection."
status: published
check:
  prompt: "What demonstrates a correct rejection in the stale tab?"
  answer: 2
  options:
    - ["The button becomes available again","That alone reveals nothing about the database state."]
    - ["The browser subtracts the counts in advance","A rejected loan could then display incorrect balances."]
    - ["A shortage message and counts matching the service","The older view reflects the response too."]
---

## Exercise

Fix TODO 3 in CLIENT. Read valueAsNumber on both number fields. Keep the independent server checks. Follow how request reads the returned state and updates the display even after rejection.

Run **python loans.py** and open the same service in two tabs. Switch one to English. In the first tab request 2 and 2, then 2 and 1. In the second try 1 and 1 without refreshing. Inspect counts and feedback after every step.

## Check your work

Record each response as status, tents, lamps and loan count. Refresh both tabs. If a response were lost in transit, why should the client avoid immediately submitting the same loan again?

<details><summary>Compare with a model answer</summary><p>Expect (409, 3, 1, 0), (201, 1, 0, 1) and (409, 1, 0, 1). The service cannot identify retries. If the result is uncertain, check the state and investigate the original loan before trying again.</p></details>

[Reference · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
