---
title: "Revo Uninstaller – what happens to disk space?"
excerpt: "A measured comparison of two erasure tools."
slug: revo-disk-space-study
original: revo-levytilatutkimus
publishedAt: "2026-12-31"
updatedAt: "2027-01-01"
status: published
author: Jeesitiimi
tags: [Windows 11, Revo, SSD]
---

## Study on December 31, 2026

Revo Uninstaller 2.7.5, Windows 11, C: drive (approximately 296.905 GiB). Two consecutive trials on one computer. PowerShell sampled DriveInfo.TotalFreeSpace approximately every two seconds and logged CSV data to D:. Units are GiB and MiB despite the original Finnish CSV headings.

| Metric | Unrecoverable Delete | Evidence Remover |
| --- | --- | --- |
| Observation window | 15:56:31–16:02:01 | 16:05:16–16:10:28 |
| Samples | 165 | 156 |
| Initial, GiB | 53.032 | 52.588 |
| Minimum, GiB | 52.579 | 0.242 |
| Final, GiB | 52.592 | 55.714 |
| Net change, GiB | −0.440 | +3.126 |

<a class="win-picture" href="/images/revo/disk-space-en.png"><img width="1500" height="990" loading="lazy" decoding="async" src="/images/revo/disk-space-en.png" alt="Two measured time series on the same 0–60 GiB scale. Unrecoverable Delete remains near 53 GiB; Evidence Remover falls to 0.242 GiB and recovers above its starting value.">Open larger chart</a>

Both plots use the same vertical scale and actual elapsed times from the CSV records. The connecting lines do not represent measurements between samples.

## Observations

Evidence Remover reduced free space by 99.54% of the initial amount. At 16:10:00 free space was 0.242 GiB, at 16:10:02 it was 6.055 GiB, and at 16:10:04 it was 55.717 GiB. Revo reported completion. This supports temporary free-space allocation. The reason for the net increase has not been verified. This is not a measurement of deleted file contents.

In the Unrecoverable Delete trial the entire C: drive was selected. Revo reported that remaining items could not be deleted. Free space did not approach zero. This trial did not support the earlier hypothesis of similar free-space filling.

## Vendor technical response, December 31, 2026

**Warning: never select the entire C: drive or another drive root in Unrecoverable Delete.** The vendor confirmed there is no separate system-file protection or whitelist of important system data. If the entire C: drive is selected, the tool attempts to permanently erase all existing files and folders that its permissions allow it to delete. This can destroy Windows or user data. Permission restrictions prevent some files from being deleted, but they do not guarantee that the system or user data survives. The tool handles existing files, not free space.

**Evidence Remover** creates one huge temporary file intended to fill the free space, according to the vendor. Once the file is deleted, the reserved space becomes available again. On a system drive, Windows may respond to low disk space by removing unnecessary logs, old restore points or other data. The tool was designed for mechanical hard drives and is not optimised for SSDs. **The vendor recommends not using Evidence Remover on SSDs.** Free-space wiping on SSDs is less reliable due to their internal design, and the extra writes cause unnecessary wear for this purpose. Neither tool is a speed-up or routine cleanup feature.

The vendor suggests that automatic Windows space recovery while the huge file grows may explain the 3.126 GiB net increase. We did not verify whether logs or restore points were removed; the explanation has not been experimentally confirmed. The earlier hypothesis that Unrecoverable Delete wipes free space is corrected based on the vendor response.

Source: Revo Uninstaller Support Team (VS Revo Group Ltd), email reply to Jeesitiimi, December 31, 2026, 17:35 GMT+2. The vendor takes a positive view of quotation and notes that these are extra features, not its core functionality, and that it is not an authority on secure data erasure.

## Limitations and safety

One trial per tool, no control run or file integrity check. Do not infer safety from the small net change: concurrent allocation and deletion may cancel out in the free-space metric. Free-space changes do not measure physical write throughput or prove irrecoverability. Other processes were not isolated. Do not repeat the system-drive deletion experiment. SSD free-space overwriting is not routine maintenance.

## Original records and read-only measurement tool

The original CSV files contain local timestamps and numerical volume statistics, not filenames, usernames or device IDs. The original byte sequences and Finnish column headings are preserved. Semicolon is the field separator and dot is the decimal separator.

- [Unrecoverable Delete: original CSV (165 samples)](/assets/revo/Revo-DiskMonitor-2026-12-31_15-56-31.csv)
- [Evidence Remover: original CSV (156 samples)](/assets/revo/Revo-DiskMonitor-2026-12-31_16-05-16.csv)
- [SHA-256 checksums](/assets/revo/SHA256SUMS.txt)

The following new PowerShell 7 script is an improved measurement tool, not the original script. It reads drive space and writes a uniquely named CSV; it does not launch Revo, delete files or fill free space. It runs without administrator access. Prefer logging to a different drive.

<a href="/assets/revo/Measure-DiskSpace.ps1" download="Measure-DiskSpace.ps1">Download Measure-DiskSpace.ps1</a>

Read the script before running it. Save it to a known folder, open PowerShell 7 there, and run a short measurement during ordinary use:

```powershell
pwsh -NoProfile -File .\Measure-DiskSpace.ps1 -Drive C: -IntervalSeconds 2 -DurationSeconds 30
```

This saves the CSV in your temporary directory, or specify an existing folder on another local fixed drive, for example `-OutputDirectory D:\Temp`. Stop with Ctrl+C; the output is flushed after each sample. Do not change execution policy to bypass security restrictions. The script does not test data recovery and the erasure experiment should not be repeated.

[Return to the user guide](/en/guides/revo-uninstaller).
