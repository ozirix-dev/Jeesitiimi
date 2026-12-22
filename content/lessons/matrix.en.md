---
lang: en
id: matrix
slug: test-matrix
title: "Prove the result at a new capacity"
goal: "Check the output type and visible result after a requirement changes."
status: published
check:
  prompt: "Which result should the space-padded 3 produce?"
  answer: 0
  options:
    - ["Success with zero left","Trimming leaves a valid exact match."]
    - ["Full","The request fits exactly."]
    - ["Invalid","Surrounding spaces are allowed."]
---

## Independent assessment

Change the capacity passed by the input handler to three. Predict results for 0, 2, 3, 4, 3e0 and a space on either side of 3. Recompile. Record observations only after making predictions.

Enter a bad value immediately after a valid one. Submit the change, test matrix and one reason a type check alone is insufficient.

## Check your work

For each row, record the input, expected kind and observed message. Explain what you would change to support a group of ten.

<details><summary>Compare with a model answer</summary><p>Zero and 3e0 are invalid. Two leaves one. Three with or without spaces leaves zero. Four is full. Supporting ten requires revisiting the input rule and its boundary tests.</p></details>
