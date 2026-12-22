---
lang: en
id: report-data
slug: handover-report
title: "Deliver a reproducible trip report"
goal: "Verify the same report in two environments after changing the filter."
status: published
check:
  prompt: "When can zero be trusted here?"
  answer: 0
  options:
    - ["The file was read and no records matched.","Include the input count as evidence."]
    - ["The file was missing.","The source was never confirmed."]
    - ["One command failed.","Investigate the failure before accepting the report."]
---

## Independent assessment

Return to the original. Choose gate A in both programs. Report the source row count, selected identifiers, seat total and exceptions across the whole file.

Try gate C, which has no departures. Decide how to distinguish an empty selection from a missing file. Confirm that the source was read successfully before calculating.

## Check your work

Provide the source, commands and acceptance criteria. If the empty sum is blank in PowerShell, handle the empty selection explicitly after a successful read.

<details><summary>Compare with a model answer</summary><p>There are six records. Gate A has R1 and R4 for a total of three. Gate C gives zero. Report R3 and R6 separately. A missing file is an error.</p></details>
