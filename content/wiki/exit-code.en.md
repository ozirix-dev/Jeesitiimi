---
id: exit-code
lang: en
title: Exit code
summary: An exit code is the number a process returns when it ends. Automation uses it to decide whether a step succeeded.
status: published
level: beginner
topics:
  - automation
synonyms:
  - exit code
  - exit status
  - return code
related:
  - digest
  - health-check
sources:
  - title: POSIX – Shell Command Language, Exit Status
    url: https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html
  - title: Microsoft – about_Automatic_Variables, LASTEXITCODE
    url: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables
reviewedAt: 2027-01-01
---

## Short definition

An exit code is an integer a process returns when it ends. By convention zero
means success and any other value means some kind of failure.

## In plain language

The exit code is the last line of a receipt: "done" or "stopped for reason X".
Automation does not read the output; it reads this number. A wrong exit code can
therefore break the whole chain.

## In more detail

The operating system passes the exit code to the caller. Shells store the most
recent value in a special variable:

| Environment | Variable |
| --- | --- |
| Bash, sh | `$?` |
| PowerShell | `$LASTEXITCODE` |
| Windows command prompt | `%ERRORLEVEL%` |

Common conventions:

| Value | Meaning |
| --- | --- |
| 0 | Success |
| 1 | General error |
| 2 | Misuse or missing argument |
| 126 | Command cannot be executed |
| 127 | Command not found |
| 128 + n | Process terminated by signal n |

These are not universal. Every tool defines its own values, and they must be
checked in that tool's documentation.

PowerShell has a specific quirk: an invalid command does not always set
`$LASTEXITCODE`. Scripts should therefore check the state explicitly.

## A practical example

```bash
if ! npm test; then
  echo "Tests failed, not continuing the release"
  exit 1
fi
```

```powershell
npm test
if ($LASTEXITCODE -ne 0) {
  Write-Error "Tests failed, not continuing the release"
  exit 1
}
```

In both cases the failure stops the chain instead of being silently skipped.

## Common misconceptions

- **"Error text in the output is enough to detect failure."** Automation reads
  the exit code, not the text.
- **"Every tool uses the same codes."** Some use their own values.
- **"A pipeline passes the code of the last command."** By default yes, but
  settings can change that behaviour.

## Related concepts

The exit code connects to the digest and the health check: both produce a result
automation can interpret.

## Sources

- The POSIX specification describes the shell exit status.
- Microsoft's documentation describes PowerShell automatic variables.
