---
title: "Reset Windows 11"
excerpt: "Check your options before resetting your PC."
original: windows-11-palautus
slug: windows-11-reset
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

**A reset can remove apps and files.** Start by backing up your data.

## Steps

1. **Back up your files.** Copy personal files to a separate drive and open a few copies. Make sure you can obtain your BitLocker recovery key if needed. Stop if either is missing.
2. **Review the options.** Plug in your charger. Press **Windows + I** and open **System → Recovery**. Opening this page alone leaves your PC untouched.
3. **Read what changes.** If you have decided to reset, select **Reset PC**. **Keep my files** reinstalls Windows and removes apps and settings. **Remove everything** also deletes personal files.
4. **Check before starting.** Choose **Cloud download** or **Local reinstall** only if you want to continue. Read the summary and the list of items to be removed. Cancel before the final confirmation if anything is unclear.

## Final check

Consult your administrator first for a work PC. Once the reset starts, keep the power connected even if the screen goes dark. Afterwards, check your files and Windows updates.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/backup-recovery/reset-your-pc)

<a class="win-picture" href="/images/ensiapu/en-windows-11-reset.svg"><img width="1080" height="1440" loading="lazy" decoding="async" src="/images/ensiapu/en-windows-11-reset.svg" alt="Reset Windows 11 Step by step.">Enlarge the illustration</a>

## Optional command file

**Open recovery settings.** The helper only opens the window. The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/20-Palautus.cmd) before using it. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/20-Palautus.cmd">Download 20-Palautus.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **20-Palautus.cmd** before double-clicking. If Windows blocks it, follow the steps above without the file.

[All topics](/en/guides/digital-first-aid) · [Give feedback](/en/contact)
