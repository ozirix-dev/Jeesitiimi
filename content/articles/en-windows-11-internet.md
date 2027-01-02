---
title: "Why is my internet down?"
excerpt: "Check whether the problem is with your PC, router or internet service."
original: windows-11-verkkoyhteys
slug: windows-11-internet
publishedAt: "2026-12-30"
status: published
author: Jeesitiimi
tags: [Windows 11, first aid, illustrated guide, CMD]
---

[← Windows 11 first aid](/en/guides/windows-11-first-aid)

The command file checks the default network route, DNS and a TCP connection to **www.microsoft.com** on port **443**. The destination can see the connection attempt. The test leaves your settings alone. You can try the steps below offline.

## Steps without the command file

1. Press **Windows + A**. Check that Wi-Fi is on and airplane mode is off. For a wired connection, check both ends of the cable.
2. Connect to your own network and try two websites.
3. Connect your phone to the same Wi-Fi network. Temporarily turn off mobile data, try the same sites and turn mobile data back on.
4. If only your PC fails, open **Get Help** and run the network troubleshooter. If both devices fail, use mobile data to check for outages with your internet provider.

## Check the result

A DNS failure means the test could not find an address. A failed port test could point to a firewall or the remote service. A successful test confirms one connection. Keep the firewall on and leave the router’s **Reset** button alone.

[Microsoft’s guide](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows)

## Optional command file

The file is unsigned. [Review the commands](https://github.com/ozirix-dev/Windows11-Ohjeet/blob/v1.1.1/cmd/06-Verkko.cmd) before using it. If your browser or Windows warns you, stop. Do not bypass security checks.

<a class="win-download" href="https://github.com/ozirix-dev/Windows11-Ohjeet/releases/download/v1.1.1/06-Verkko.cmd">Download 06-Verkko.cmd</a>

Press **Windows + E**, open **Downloads** and check the name **06-Verkko.cmd** before double-clicking. If the file is missing, press **Ctrl + J** to open your browser’s downloads.

<a class="win-picture" href="/images/windows11/06-Verkko.webp"><img width="1024" height="1536" loading="lazy" decoding="async" src="/images/windows11/06-Verkko.webp" alt="Why is my internet down? Illustrated steps in Finnish.">Enlarge the illustration (Finnish)</a>

## Still stuck?

[Choose another Windows 11 guide](/en/guides/windows-11-first-aid) or [tell us which step was unclear](/en/contact). Include the guide title and the step. Leave out personal details, passwords and screenshots.
