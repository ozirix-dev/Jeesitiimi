---
lang: en
id: contract
slug: input-contract
title: "Define a valid seat request"
goal: "Separate invalid input from a valid request that exceeds capacity."
status: published
check:
  prompt: "How should a request for five seats on a four-seat trip be classified?"
  answer: 0
  options:
    - ["Full","The number is valid but the trip lacks capacity."]
    - ["Invalid","Five satisfies the input rule."]
    - ["Success with one seat left","Subtracting five from four would give a negative balance."]
---

## Exercise

Download **seats.ts** into an empty folder. Accept a single digit from 1 to 9 after trimming surrounding whitespace. Assume available is a trusted integer from 0 to 9. A valid request may exceed that number.

Predict the results for an empty string, 4 and 5 with four seats available. Compile the starter and run the second command only if compilation succeeds.

```powershell
tsc --strict --target es2022 --module none --noEmitOnError seats.ts
node seats.js
```

## Check your work

Compare the output with your predictions. The empty request is incorrectly accepted. Save this observation before editing. If tsc is missing, use a practice environment with TypeScript installed.

<details><summary>Compare with a model answer</summary><p>Converting an empty string to a number produces zero. Four fits exactly. Five has valid syntax but exceeds capacity.</p></details>
