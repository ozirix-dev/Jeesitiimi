---
lang: en
id: spec
slug: acceptance-rule
title: "Define the rule before testing"
goal: "Write a set of examples that distinguish valid and invalid requests."
status: published
check:
  prompt: "Which request tests an exact fit?"
  answer: 2
  options:
    - ["No seats available, one requested","This checks a sold-out trip."]
    - ["Three available, zero requested","This checks the lower limit."]
    - ["One seat available, one requested","The request equals the positive capacity."]
---

## Exercise

Save **release.test.mjs** in an empty folder. Accept a positive whole number of seats when at least that many are available. Available seats may be zero. Both arguments must be integers.

Predict the results for (1,1), (0,1), (3,2), (3,0) and (3,1.5). The first number is capacity.

## Check your work

Explain each result before looking at the implementation. Identify a case where checking only the upper limit would give the wrong answer.

<details><summary>Compare with a model answer</summary><p>Expected results are true, false, true, false and false. Zero fits under three but violates the minimum request size.</p></details>
