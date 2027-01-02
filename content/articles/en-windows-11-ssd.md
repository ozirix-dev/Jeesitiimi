---
title: "Is my SSD healthy?"
excerpt: "Check drive health and recognise warning signs."
original: windows-11-ssd
slug: windows-11-ssd
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

**If Windows reports a critical warning, copy important files elsewhere immediately.** If the drive disappears or files fail to open, stop and ask for help. The command file shows physical disk status and temperature when available.

## Steps without the command file

1. Press **Windows + I** and open **System → Storage → Advanced storage settings → Disks & volumes**.
2. Select the physical disk, such as **Disk 0**, rather than a volume such as **C:**. Check its model and size.
3. Open **Properties** and look for **Drive health**.
4. Read the status and any warnings. Leave formatting and partition controls alone.

## Check the result

**Healthy** means the check found no warning. For **Warning** or **Unhealthy**, secure your files first. **Unknown** or missing information is inconclusive. Check the manufacturer’s diagnostic tool.

Windows may show health information only for NVMe drives. SATA and USB drives can lack status or temperature readings. Even a healthy reading cannot guarantee that the disk will keep working.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device)

## Optional command file

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/10-SSD.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/10-SSD.cmd">Download 10-SSD.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **10-SSD.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

<a class="win-picture" href="/images/windows11/10-SSD.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/10-SSD.webp" alt="Is my SSD healthy? Illustrated steps in Finnish.">Enlarge the illustration (Finnish)</a>

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
