---
id: pipeline
lang: en
title: Pipeline
summary: A pipeline passes the output of one command to the next, letting small tools be combined.
status: published
level: beginner
topics:
  - automation
synonyms:
  - pipeline
  - command chain
  - pipe
related:
  - csv
  - terminal
  - exit-code
sources:
  - title: POSIX – Shell Command Language, Pipelines
    url: https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html
  - title: Microsoft – about_Pipelines
    url: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines
reviewedAt: 2027-01-01
---

## Short definition

A pipeline connects commands so the output of one becomes the input of the next.
Each stage does one thing.

## In plain language

A pipeline is like a factory line. The first station cuts, the second measures and
the third packs. Nobody does everything alone.

## In more detail

In Bash and PowerShell the chain is written with a vertical bar:

```bash
cat trips.csv | grep Luhanka | wc -l
```

```powershell
Import-Csv .\trips.csv | Where-Object place -eq "Luhanka" | Measure-Object
```

The implementation differs:

| Environment | Transport |
| --- | --- |
| Bash, sh | Text stream |
| PowerShell | Object stream |

PowerShell passes objects, so fields can be referenced by name. Bash passes text,
so fields must be parsed separately.

The exit code of a pipeline is by default the last command's code. That can hide
an earlier failure if it is not handled.

## A practical example

```bash
grep -c "Luhanka" trips.csv
```

The same task without a pipeline is often clearer. Build the chain only when one
command's options are not enough.

## Common misconceptions

- **"A long pipeline is efficient."** It is often hard to read and error-prone.
- **"A pipeline stops at the first error."** By default it does not.
- **"Bash and PowerShell pipelines behave the same."** The transport differs
  significantly.

## Related concepts

The pipeline connects to CSV, the terminal and the exit code.

## Sources

- The POSIX specification describes how pipes work.
- Microsoft's documentation describes PowerShell object pipelines.
