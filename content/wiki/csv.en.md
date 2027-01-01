---
id: csv
lang: en
title: CSV
summary: CSV is a plain-text table format where fields are separated by a comma and rows by a newline.
status: published
level: beginner
topics:
  - programming
synonyms:
  - CSV
  - comma separated values
  - delimited text
related:
  - pipeline
  - file-extension
sources:
  - title: RFC 4180 – Common Format and MIME Type for CSV Files
    url: https://www.rfc-editor.org/rfc/rfc4180.html
  - title: MDN – table element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table
reviewedAt: 2027-01-01
---

## Short definition

CSV is a simple text format for a table. Each line is a row and fields are
separated by an agreed character, usually a comma.

## In plain language

CSV is a table written into an ordinary text file. It opens in Excel but is also
readable by any program.

## In more detail

A simple example:

```csv
name,place,seats
Luhanka trek,Luhanka,8
Jyväskylä trek,Jyväskylä,12
```

Important rules:

| Rule | Meaning |
| --- | --- |
| Quotes | A field containing a comma or newline is quoted |
| Double quotes | A quote inside a quoted field is written twice |
| Header row | Common but not mandatory |
| Delimiter | A comma, sometimes a semicolon |

In much of Europe Excel uses a semicolon because the decimal separator is a
comma. The same file can therefore look different under different settings.

CSV does not describe data types. Everything is text, and interpretation happens
on read.

## A practical example

```powershell
Import-Csv .\trips.csv | Where-Object { [int]$_.seats -gt 10 }
```

The filter works once you remember that `seats` is text and must be converted to a
number.

## Common misconceptions

- **"CSV always uses commas."** The delimiter varies.
- **"CSV preserves types."** It does not. Everything is text.
- **"CSV is a safe format."** A cell starting with `=` can execute as a formula in
  a spreadsheet application.

## Related concepts

CSV connects to the pipeline and to file extensions.

## Sources

- RFC 4180 describes the CSV format and quoting rules.
- MDN's table page describes table structure in HTML.
