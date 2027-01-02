---
title: "Find a Windows 11 update error code"
excerpt: "Record the error code and try the Windows Update troubleshooter."
original: windows-11-paivitykset
slug: windows-11-update-errors
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

Write down the error code and the update number beginning with **KB**, if shown. The command file opens Troubleshoot settings. Continue at step 3. It leaves the update service and cache alone.

## Steps without the command file

1. Press **Windows + I** and open **Windows Update**. Save your work and restart if prompted. Keep the computer powered on during the update.
2. Check your [internet connection](/en/guides/windows-11-internet) and [free disk space](/en/guides/windows-11-free-space).
3. Open **Settings → System → Troubleshoot → Other troubleshooters**. Select **Run** next to **Windows Update**. If it is missing, open **Get Help** and search for **Windows Update**.
4. Accept only fixes you understand. Return to **Windows Update** and select **Check for updates**.

## Check the result

Look at **Update history**. If the error returns, give the KB number, error code and [Windows version](/en/guides/windows-11-device-info) to the person helping you. Leave system folders alone.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/windows-update-troubleshooter)

## Optional command file

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/05-Paivitykset.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/05-Paivitykset.cmd">Download 05-Paivitykset.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **05-Paivitykset.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

<a class="win-picture" href="/images/windows11/05-Paivitykset.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/05-Paivitykset.webp" alt="Find a Windows 11 update error code Illustrated steps in Finnish.">Enlarge the illustration (Finnish)</a>

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
