---
id: terminal
lang: en
title: Terminal
summary: A terminal is a window where text commands are entered. It shows the output as text rather than a graphical result.
status: published
level: beginner
topics:
  - windows-linux-macos
synonyms:
  - terminal
  - command line
  - shell
related:
  - pipeline
  - exit-code
  - file-extension
sources:
  - title: Microsoft – PowerShell documentation
    url: https://learn.microsoft.com/en-us/powershell/
  - title: POSIX – Shell Command Language
    url: https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html
reviewedAt: 2027-01-01
---

## Short definition

A terminal is a text-based interface where commands are entered by typing. It is
the same thing as a command-line environment.

## In plain language

A terminal is like a conversation with the machine. You type a command and the
machine answers in text. A graphical interface does the same with a mouse, but a
terminal states more precisely what happened.

## In more detail

Key concepts:

| Concept | Meaning |
| --- | --- |
| Shell | The program reading the command (Bash, PowerShell) |
| Working directory | The folder where the command runs |
| Path | The location of a file or folder |
| Exit code | The command result as a number |
| Environment variable | A setting that affects commands |

On Windows, PowerShell is the current default. `cmd.exe` is the older shell with
different syntax. Their commands are not interchangeable.

Safety: do not paste a command from an unknown guide without reading it. Check
especially `Remove-Item`, `rm`, `format` and pipelines that move files.

## A practical example

```powershell
Get-Location
Get-ChildItem
```

The first prints the current folder. The second lists its contents. These two
commands are often enough to know where you are and what surrounds you.

## Common misconceptions

- **"The terminal is dangerous."** Pasting commands without understanding them is
  dangerous.
- **"Bash and PowerShell are the same."** Syntax and piping differ.
- **"The terminal is only for developers."** The same command can be the fastest
  way to check a file's state.

## Related concepts

The terminal connects to pipelines, exit codes and file extensions.

## Sources

- Microsoft's PowerShell documentation describes the shell and its commands.
- The GNU Bash manual describes the Bash language and pipes.
