---
id: file-extension
lang: en
title: File extension
summary: A file extension is the last part of a filename that indicates the file type. It does not prove what the file actually contains.
status: published
level: beginner
topics:
  - windows-linux-macos
synonyms:
  - file extension
  - filename suffix
  - file type
related:
  - save
  - csv
sources:
  - title: Microsoft – Common file name extensions in Windows
    url: https://support.microsoft.com/en-us/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01
  - title: IANA – Media Types
    url: https://www.iana.org/assignments/media-types/media-types.xhtml
reviewedAt: 2027-01-01
---

## Short definition

A file extension is the last part of a filename after a dot, such as `.txt` or
`.jpg`. The operating system and applications use it for decisions.

## In plain language

A file extension is like a package label. It says what should be inside. The label
can still be wrong.

## In more detail

By default Windows shows only one extension. A file named `page.html.txt` is
displayed as `page.html`. That is a common source of confusion: the user believes
they made an HTML file but made a text file.

Important points:

| Point | Meaning |
| --- | --- |
| Hidden extensions | Show them before troubleshooting |
| Multiple dots | The last part is the extension |
| Renaming | Changing the name does not change the content |
| Security | A wrong extension can open the file in the wrong program |

The real type is best confirmed from the content, not the name. Images and
documents begin with a recognisable header.

## A practical example

In PowerShell:

```powershell
Get-ChildItem *.txt | Select-Object Name, Length
```

If the name ends in `.html.txt`, it is a text file. A browser will not treat it as
HTML without the right extension or content type.

## Common misconceptions

- **"Renaming the extension changes the file."** It only changes the name.
- **"Windows always shows the extension."** It does not by default.
- **"The extension says whether a file is safe."** It does not. It only says which
  program is usually used.

## Related concepts

The file extension connects to saving and to CSV.

## Sources

- Microsoft's article lists common file name extensions on Windows.
- The IANA media type registry defines the content types that extensions usually
  correspond to.
