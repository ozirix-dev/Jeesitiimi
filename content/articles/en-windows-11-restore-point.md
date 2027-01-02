---
title: "How do I create a restore point?"
excerpt: "Create a restore point before installing a driver or app."
original: windows-11-palautuspiste
slug: windows-11-restore-point
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

The command file opens **System Protection**. You still need to select **Create** and confirm. You may need administrator rights. **Back up your personal files separately.**

## Steps without the command file

1. Search for **Create a restore point** in Start and open **System Protection**.
2. Select the Windows drive, usually **C:**. If protection is off, select **Configure → Turn on system protection**, check the disk space allowance and select **Apply → OK**. If the setting is locked, ask for help.
3. Select **Create** and enter a name such as **Before printer installation**.
4. Select **Create** again and wait for confirmation.

## Check the result

Proceed with the installation only after Windows confirms creation. If it fails, record the error. **System Restore** uses an existing point to roll back changes. Leave older points intact.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/backup-recovery/system-protection)

## Optional command file

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/09-Palautuspiste.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/09-Palautuspiste.cmd">Download 09-Palautuspiste.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **09-Palautuspiste.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

<a class="win-picture" href="/images/windows11/09-Palautuspiste.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/09-Palautuspiste.webp" alt="How do I create a restore point? Illustrated steps in Finnish.">Enlarge the illustration (Finnish)</a>

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
