---
title: "My printer won’t print"
excerpt: "Check the connection and see whether your print job is stuck in the queue."
original: windows-11-tulostin
slug: windows-11-printer
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

The Windows key has four panes. For a keyboard shortcut, hold down the first key and press the second.

## Steps

1. **Check the printer.** Check the paper, cover and any error message. Connect the USB cable or make sure the PC and wireless printer are on the same network.
2. **Open Settings.** Press **Windows + I** and select **Bluetooth & devices → Printers & scanners**.
3. **Choose your printer.** Select the right model and open the print queue. Cancel only your own stuck job. Leave other people’s jobs alone.
4. **Try one page.** Open a document, press **Ctrl + P** and select the same printer. Choose page 1 and print once.

## Final check

If the printer is offline, stop sending jobs. Check its display and connection before trying again.

[Microsoft’s guide](https://support.microsoft.com/en-gb/windows/hardware/printer/fix-print-job-stuck-in-queue-errors-in-windows)

<a class="win-picture" href="/images/ensiapu/en-windows-11-printer.svg"><img width="1080" height="1440" loading="lazy" decoding="async" src="/images/ensiapu/en-windows-11-printer.svg" alt="My printer won’t print Step by step.">Enlarge the illustration</a>

## Optional command file

**Open printer settings.** The helper only opens the window. The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/11-Tulostin.cmd) before using it. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/11-Tulostin.cmd">Download 11-Tulostin.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **11-Tulostin.cmd** before double-clicking. If Windows blocks it, follow the steps above without the file.

[All topics](/en/guides/digital-first-aid) · [Give feedback](/en/contact)
