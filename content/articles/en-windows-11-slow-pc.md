---
title: "Why is my PC slow?"
excerpt: "Find out in a minute whether the processor, memory or disk is under heavy load."
original: windows-11-hitaus
slug: windows-11-slow-pc
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

**Run the test while the PC is slow.** The command file shows memory use and the average of five CPU readings. Use Task Manager to check disk activity. The file leaves all apps open.

## Steps without the command file

1. Hold down **Ctrl** and **Shift** (the key with the up arrow). Press **Esc**, then release the keys.
2. Select **Performance**. If you see only icons, open the three-line menu at the top left.
3. Watch **CPU**, **Memory** and **Disk** for a minute. Note which figure stays high.
4. Open **Processes** and click the matching column heading until the highest figure appears at the top. Write down the app’s name.

## Check the result

A brief spike is normal. If a familiar app keeps using a lot of resources, save your work and close it normally. Compare the figures again. Leave unfamiliar processes alone.

If your PC is slowest just after signing in, check [startup apps](/en/guides/windows-11-startup-apps). If your drive is full, check [free space](/en/guides/windows-11-free-space). In Task Manager, the disk percentage measures activity. To see how full the drive is, use Storage settings.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows)

## Optional command file

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/01-Hitaus.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/01-Hitaus.cmd">Download 01-Hitaus.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **01-Hitaus.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

<a class="win-picture" href="/images/windows11/01-Hitaus.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/01-Hitaus.webp" alt="Why is my PC slow? Illustrated steps in Finnish.">Enlarge the illustration (Finnish)</a>

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
