---
title: "Automatic sign-in"
excerpt: "First check who else could access your PC. Learn how to enable automatic sign-in and undo the change."
original: windows-11-automaattinen-kirjautuminen
slug: windows-11-automatic-sign-in
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

**Use this only on your own PC in a secure place.** Anyone who starts it can access your account. An administrator can retrieve the saved password. Automatic sign-in leaves the computer’s performance unchanged. Avoid it on shared PCs, laptops and work devices.

Choose just one method. Use your own account password. A PIN will fail.

## Windows account settings

1. Hold down the Windows key with four panes and press **R**.
2. Type **netplwiz** and press **Enter**.
3. Select your account. Clear **Users must enter a user name and password to use this computer**.
4. Select **Apply**, confirm your account password twice and select **OK**. Save your work and restart.

To undo the change, tick the box again and select **Apply**.

<a class="win-picture" href="/images/windows11/Roope-Netplwiz.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/Roope-Netplwiz.webp" alt="The Windows key and the User Accounts options in Finnish.">Enlarge the illustration (Finnish)</a>

## If the checkbox is missing

Check **Settings → Accounts → Sign-in options → Additional settings**. Requiring Windows Hello can hide the checkbox. Turning off that requirement also allows password sign-in. If the setting is locked or you are unsure, leave it alone. If you changed it, reopen netplwiz.

<a class="win-picture" href="/images/windows11/Roope-Windows-Hello.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/Roope-Windows-Hello.webp" alt="Windows Hello settings and reopening netplwiz, in Finnish.">Enlarge the illustration (Finnish)</a>

## Alternative method with Microsoft Autologon

The command file downloads [Microsoft Autologon](https://learn.microsoft.com/en-us/sysinternals/downloads/autologon) and checks its signature. You need internet access and administrator rights.

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/Roope-Autologin.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/Roope-Autologin.cmd">Download Roope-Autologin.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **Roope-Autologin.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

1. Approve Autologon’s permission request only if the publisher is **Microsoft Corporation**. If Windows blocks it, stop and ask for help.
2. Read the licence terms and select **Agree** if you accept them.
3. Check **Username** and **Domain**. The illustration uses example values. If you do not recognise the account, close the window. Enter your account password only in Autologon’s **Password** field. Use the password in place of your PIN. Select **Enable**.
4. Select **OK** on the success message. Save your work and restart. Autologon accepts the password without checking it first.

<a class="win-picture" href="/images/windows11/Roope-Autologin.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/Roope-Autologin.webp" alt="Autologon windows and restarting the PC, in Finnish.">Enlarge the illustration (Finnish)</a>

## How do I turn off Autologon?

Run the command file again and select **Disable** in Autologon. To skip automatic sign-in once, hold down **Shift** as Windows starts signing you in.

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
