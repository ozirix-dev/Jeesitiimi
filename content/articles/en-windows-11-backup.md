---
title: "Back up files with File History"
excerpt: "Turn on File History and check that you can find a backed-up file."
original: windows-11-varmistus
slug: windows-11-backup
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

**Avoid formatting a drive that contains files.** Check its name and free space first.

## Steps

1. **Connect your drive.** Use your own external drive with enough free space. If Windows asks to format it, stop. Formatting can erase your data.
2. **Find Control Panel.** Press the Windows key, type **Control Panel** and press Enter. Select **System and Security → File History**.
3. **Check the destination.** Verify the drive name. Use **Select drive** if needed. Select **Turn on** and wait for the first backup to finish.
4. **Check the backup.** Open **Restore personal files**, find a familiar file and check the date. You can close the window without restoring anything.

## Final check

File History covers only certain locations. Check custom folders and files stored only in the cloud. Keep a separate offline copy of important files too.

[Microsoft’s guide](https://support.microsoft.com/en-gb/windows/experience/backup-recovery/backup-and-restore-with-file-history)

<a class="win-picture" href="/images/ensiapu/en-windows-11-backup.svg"><img width="1080" height="1440" loading="lazy" decoding="async" src="/images/ensiapu/en-windows-11-backup.svg" alt="Back up files with File History Step by step.">Enlarge the illustration</a>

## Optional command file

**Open File History.** The helper only opens the window. The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/16-Varmistus.cmd) before using it. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/16-Varmistus.cmd">Download 16-Varmistus.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **16-Varmistus.cmd** before double-clicking. If Windows blocks it, follow the steps above without the file.

[All topics](/en/guides/digital-first-aid) · [Give feedback](/en/contact)
