---
title: "Repair Windows system files"
excerpt: "Check Windows files with DISM and System File Checker."
original: windows-11-jarjestelmatiedostot
slug: windows-11-system-files
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

Try this if Windows features keep crashing or you suspect damaged system files. **Back up important files, save your work, plug in your charger and check your internet connection.** If the drive reports a problem, stop and [check its health](/en/guides/windows-11-ssd). If possible, install available Windows updates and restart first.

The command file asks for **K** to repair or **E** to exit. It may ask for administrator permission twice. Approve only Windows tools you started yourself. The first repairs the files Windows uses for repairs. The second checks system files. Wait for both to finish and read the result in the second window before pressing a key.

## Steps without the command file

1. Press the Windows key and type **cmd**. Select **Command Prompt → Run as administrator**. If you lack permission, ask for help.
2. Type the first command and press Enter.

   ```bat
   DISM.exe /Online /Cleanup-Image /RestoreHealth
   ```

3. Wait for the success message. If Windows asks for a restart, restart and begin again. If you see an error, record the code and stop.
4. Once the first command succeeds, type the next command and press Enter.

   ```bat
   sfc.exe /scannow
   ```

## Check the result

Wait for the final message. A progress indicator of 100% alone tells you little. If Windows found no integrity violations, the check is complete. If it repaired files, restart and try the action that failed. If some files could not be repaired, save the message and ask for help. There is no direct way to undo the repair.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/backup-recovery/using-system-file-checker-in-windows)

## Optional command file

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/04-Korjaus.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/04-Korjaus.cmd">Download 04-Korjaus.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **04-Korjaus.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

<a class="win-picture" href="/images/windows11/04-Korjaus.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/04-Korjaus.webp" alt="Repair Windows system files Illustrated steps in Finnish.">Enlarge the illustration (Finnish)</a>

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
