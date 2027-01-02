---
title: "Which apps start automatically?"
excerpt: "Speed up sign-in by stopping a familiar app from launching automatically."
original: windows-11-kaynnistyvat-ohjelmat
slug: windows-11-startup-apps
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

The command file opens **Settings → Apps → Startup**. Take a note of the original setting before you change it. The illustration shows the Task Manager method.

## Steps without the command file

1. Press **Ctrl + Shift + Esc** and select **Startup apps**.
2. Look at **Status** and **Startup impact**. Choose a familiar app you can open yourself, such as a music player.
3. Right-click the app and select **Disable**. In Settings, turn off its switch instead.
4. Save your work and restart your PC.

## Check the result

The app should stay closed until you open it from **Start**. To undo the change, select **Enable** in Task Manager or turn the switch back on.

Leave security, backup and sync tools, drivers and unfamiliar apps enabled.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows)

## Optional command file

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/02-Kaynnistys.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/02-Kaynnistys.cmd">Download 02-Kaynnistys.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **02-Kaynnistys.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

<a class="win-picture" href="/images/windows11/02-Kaynnistys.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/02-Kaynnistys.webp" alt="Which apps start automatically? Illustrated steps in Finnish.">Enlarge the illustration (Finnish)</a>

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
